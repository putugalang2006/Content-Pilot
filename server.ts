import express from "express";
import path from "path";
import dotenv from "dotenv";
import { fileURLToPath } from "url";
import { GoogleGenAI, Type } from "@google/genai";
import { createServer as createViteServer } from "vite";

dotenv.config();

let resolvedFilename = "";
let resolvedDirname = "";

try {
  if (typeof import.meta !== "undefined" && import.meta.url) {
    resolvedFilename = fileURLToPath(import.meta.url);
    resolvedDirname = path.dirname(resolvedFilename);
  }
} catch (e) {
  // Safe layout block
}

const hasCjsFilename = typeof __filename !== "undefined";
const hasCjsDirname = typeof __dirname !== "undefined";

const appFilename = resolvedFilename || (hasCjsFilename ? __filename : "");
const appDirname = resolvedDirname || (hasCjsDirname ? __dirname : process.cwd());

const app = express();
const PORT = 3000;

// Increase payload limit for base64 image uploads
app.use(express.json({ limit: "20mb" }));
app.use(express.urlencoded({ limit: "20mb", extended: true }));

// Initialize Gemini API
let ai: GoogleGenAI | null = null;
const apiKey = process.env.GEMINI_API_KEY;

if (apiKey && apiKey !== "MY_GEMINI_API_KEY" && apiKey.trim() !== "") {
  try {
    ai = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
    console.log("✅ Gemini API Client successfully initialized.");
  } catch (error) {
    console.error("❌ Failed to initialize GoogleGenAI client:", error);
  }
} else {
  console.log("⚠️ GEMINI_API_KEY is not defined or is a placeholder. Using intelligent fallbacks.");
}

// ==========================================
// 1. AI PRODUCT ANALYSIS & STUDIO DESIGNS
// ==========================================
app.post("/api/analyze-product", async (req, res) => {
  const { imageBase64, mimeType, notes, ratio } = req.body;

  // Standard high-quality fallbacks in Indonesian
  const defaultFallbacks = {
    productName: "Produk UMKM Hebat",
    category: "Gaya Hidup & Kebutuhan",
    description: "Produk berkualitas tinggi yang dirancang khusus untuk memenuhi kebutuhan gaya hidup modern Anda.",
    templates: [
      {
        id: "studio",
        title: "KUALITAS TERBAIK",
        tagline: "Pilihan Sempurna untuk Kenyamanan Harian Anda",
        badge: "Edisi Premium",
        bgGradientFrom: "#0f172a", // slate-900
        bgGradientTo: "#1e1b4b",   // indigo-950
        textColor: "#ffffff",
        accentColor: "#10b981",    // emerald-500
        placement: "bottom"
      },
      {
        id: "minimalist",
        title: "ELEGANT & AMBIENT",
        tagline: "Desain Minimalis yang Memberikan Kehangatan Alami",
        badge: "Terlaris",
        bgGradientFrom: "#fafaf9", // stone-50
        bgGradientTo: "#e7e5e4",   // stone-200
        textColor: "#1c1917",      // stone-900
        accentColor: "#3b82f6",    // blue-500
        placement: "top"
      },
      {
        id: "promo",
        title: "PROMO SPESIAL UMKM",
        tagline: "Dapatkan Penawaran Eksklusif dengan Harga Terbaik",
        badge: "Diskon 50%",
        bgGradientFrom: "#7c2d12", // orange-950
        bgGradientTo: "#451a03",   // amber-950
        textColor: "#ffffff",
        accentColor: "#f59e0b",    // amber-500
        placement: "center"
      },
      {
        id: "pilot",
        title: "CONTENT PILOT EXCLUSIVE",
        tagline: "Navigasi Sukses Bisnis UMKM Hebat Indonesia",
        badge: "Template Utama",
        bgGradientFrom: "#1e40af", // blue-800
        bgGradientTo: "#eff6ff",   // blue-50
        textColor: "#1e3a8a",      // blue-800
        accentColor: "#f59e0b",    // amber-500
        placement: "bottom"
      },
      {
        id: "organic",
        title: "ALAMI & SEGAR",
        tagline: "Kemurnian Alam yang Menyehatkan Keluarga Anda",
        badge: "100% Organik",
        bgGradientFrom: "#064e3b", // emerald-950
        bgGradientTo: "#ecfdf5",   // emerald-50
        textColor: "#064e3b",      // emerald-950
        accentColor: "#10b981",    // emerald-500
        placement: "top"
      }
    ]
  };

  if (!ai) {
    return res.json(defaultFallbacks);
  }

  try {
    let contents: any[] = [];
    let promptText = `Anda adalah asisten pemasaran digital profesional untuk UMKM Indonesia. 
Analisis produk ini dan hasilkan rekomendasi desain modern bernilai tinggi dalam bahasa Indonesia.
Panduan Rasio yang dipilih oleh pengguna: ${ratio || "1:1"}.
Silakan buat tepat 5 template desain visual kreatif berikut:
1. "studio" (Premium Studio Background - misterius, kontras tinggi, bernuansa emas/emerald/indigo premium)
2. "minimalist" (Minimalist Aesthetic - bernuansa terang, pastel lembut, krem/putih bersih, segar)
3. "promo" (Promo/Discount Banner - bernuansa cerah, merah/oranye/kuning hangat yang merangsang pembelian, ada teks diskon)
4. "pilot" (Content Pilot Exclusive - bertema biru gradasi putih yang elegan, profesional, modern, tepercaya)
5. "organic" (Alami & Segar - bertema hijau emerald gradasi mint yang ramah lingkungan, organik, sehat)

Tentukan title (maksimal 3 kata), tagline (maksimal 7 kata), badge (maksimal 3 kata, seperti "Diskon 30%", "Edisi Baru", "Lokal Pride"), serta warna gradien background (bgGradientFrom, bgGradientTo dalam Hex), warna teks (textColor), dan warna aksen tombol/badge (accentColor) yang harmonis dengan gambar produk.`;

    if (notes) {
      promptText += `\nCatatan tambahan dari UMKM tentang produk: "${notes}"`;
    }

    if (imageBase64) {
      let cleanBase64 = imageBase64;
      let resolvedMimeType = mimeType || "image/jpeg";

      // If it is a remote url (e.g. demo product unsplash link), fetch and convert it to Base64
      if (imageBase64.startsWith("http://") || imageBase64.startsWith("https://")) {
        try {
          console.log("🌐 Fetching remote reference image for backend analysis:", imageBase64);
          const imageRes = await fetch(imageBase64);
          if (imageRes.ok) {
            const buffer = await imageRes.arrayBuffer();
            cleanBase64 = Buffer.from(buffer).toString("base64");
            const contentType = imageRes.headers.get("content-type");
            if (contentType) {
              resolvedMimeType = contentType;
            }
          }
        } catch (fetchErr) {
          console.error("❌ Failed to resolve remote image URL:", fetchErr);
        }
      } else {
        // Remove data URL prefix if present for raw uploaded file
        cleanBase64 = imageBase64.replace(/^data:image\/\w+;base64,/, "");
      }

      contents.push({
        inlineData: {
          mimeType: resolvedMimeType,
          data: cleanBase64
        }
      });
    }

    contents.push({ text: promptText });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: { parts: contents },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            productName: { type: Type.STRING, description: "Nama produk yang diidentifikasi dari gambar" },
            category: { type: Type.STRING, description: "Kategori umum produk tersebut" },
            description: { type: Type.STRING, description: "Deskripsi singkat elegan produk tersebut" },
            templates: {
              type: Type.ARRAY,
              description: "Tepat 5 objek template desain: studio, minimalist, promo, pilot, dan organic",
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING, description: "Harus berupa 'studio', 'minimalist', 'promo', 'pilot', atau 'organic'" },
                  title: { type: Type.STRING, description: "Judul utama promosi (singkat & powerful)" },
                  tagline: { type: Type.STRING, description: "Kalimat ajakan/deskripsi super menarik" },
                  badge: { type: Type.STRING, description: "Badge penjualan menarik (misal 'Diskon 40%', 'Best Seller')" },
                  bgGradientFrom: { type: Type.STRING, description: "Hex Code warna gradien awal background (misal #1e293b)" },
                  bgGradientTo: { type: Type.STRING, description: "Hex Code warna gradien akhir background (misal #0f172a)" },
                  textColor: { type: Type.STRING, description: "Hex Code warna teks utama yang terbaca jelas (putih/gelap)" },
                  accentColor: { type: Type.STRING, description: "Hex Code warna aksen sorotan tombol (misal #10b981)" },
                  placement: { type: Type.STRING, description: "Posisi elemen teks: 'top', 'bottom', atau 'center'" }
                },
                required: ["id", "title", "tagline", "badge", "bgGradientFrom", "bgGradientTo", "textColor", "accentColor", "placement"]
              }
            }
          },
          required: ["productName", "category", "description", "templates"]
        }
      }
    });

    const outputText = response.text;
    if (outputText) {
      const parsed = JSON.parse(outputText.trim());
      // Validate structure to prevent front-end crashes
      if (parsed.templates && parsed.templates.length >= 3) {
        return res.json(parsed);
      }
    }
    return res.json(defaultFallbacks);
  } catch (error) {
    console.error("❌ Error in AI Image analysis:", error);
    return res.json(defaultFallbacks);
  }
});

// ==========================================
// 2. AI CAPTION GENERATOR
// ==========================================
app.post("/api/generate-captions", async (req, res) => {
  const { keywords, tone, productContext } = req.body;

  if (!keywords) {
    return res.status(400).json({ error: "Kata kunci produk wajib diisi." });
  }

  const defaultFallbacks = [
    {
      variant: 1,
      caption: `🔥 *EDISI TERBATAS UNTUK ANDA!* 🔥\n\nIngin tampil beda dan percaya diri setiap hari? Produk terbaik kami "${keywords}" hadir membawa perubahan nyata bagi hidup Anda.\n\nKenapa harus pilih kami?\n✅ Kualitas Premium Terbaik\n✅ Dibuat dengan cinta oleh produk lokal\n✅ Nyaman & Tahan Lama\n\nYuk, pesan sekarang sebelum kehabisan! Stok sangat terbatas, lho. Klik link di bio kami untuk detail lengkap! 👇\n\n#UMKMBangkit #ProdukLokal #PremiumQuality #GayaHidup Modern #PesanSekarang`,
      highlights: ["Hard Sell", "Menarik Perhatian", "Call to Action Terang"]
    },
    {
      variant: 2,
      caption: `🌻 *Keseimbangan dalam Kesederhanaan* 🌻\n\nTerkadang, kebahagiaan terbesar datang dari hal kecil yang mendampingi hari kita secara fungsional. Kenalkan "${keywords}", kawan setia petualangan harian Anda.\n\nDirancang dengan estetika minimalis modern, cocok sekali disandingkan dengan gaya hidup dinamis Anda yang serba praktis namun tetap mementingkan keindahan.\n\nBagikan cerita Anda dengan kami hari ini. Bagian mana dari produk ini yang paling mencuri perhatian Anda?\n\n#MinimalistDesign #Aesthetics #LokalHebat #CeritaKeseharian #SelfCareIndo`,
      highlights: ["Casual Storytelling", "Membangun Hubungan", "Estetik"]
    },
    {
      variant: 3,
      caption: `💼 *Investasikan Kualitas untuk Bisnis & Aktivitas Anda* 💼\n\nMenghadapi tantangan profesional menuntut kompartemen dan sarana kerja yang efisien. Kami mempersembahkan "${keywords}", solusi terintegrasi untuk mengoptimalkan performa harian Anda dengan daya tahan luar biasa.\n\nKami menekankan ergonomi dan fungsionalitas murni demi menunjang produktivitas tanpa kompromi.\n\nHubungi representatif kami untuk penawaran korporat atau konsultasi pembelian skala menengah.\n\n#Produktivitas #ProfesionalIndonesia #KerjaCerdas #UMKMHebat #SolusiBisnis`,
      highlights: ["Fokus Profesional", "Sangat Jelas", "B2C & B2B friendly"]
    }
  ];

  if (!ai) {
    return res.json({ captions: defaultFallbacks });
  }

  try {
    let contextPrompt = "";
    if (productContext) {
      contextPrompt = `Konteks Tambahan Produk dari analisis AI: 
- Nama Produk Terdeteksi: ${productContext.productName || ""}
- Deskripsi: ${productContext.description || ""}`;
    }

    const promptText = `Anda adalah Copywriter Media Sosial Profesional untuk UMKM Indonesia.
Buat 3 varian marketing captions yang menarik, autentik, dan mendorong konversi tinggi (high-converting) dalam bahasa Indonesia untuk produk/bisnis berikut:
Kata Kunci/Catatan: "${keywords}"
Tone Suara yang diminta: "${tone || "Casual"}"

${contextPrompt}

Persyaratan Captions:
- Setiap varian memiliki gaya penulisan unik bertema tone "${tone}" (misal: Varian 1 fokus emosi/cerita, Varian 2 fokus promo/diskon hard-sell, Varian 3 tips manfaat edukatif).
- Gunakan emoji yang relevan untuk memberi jeda visual yang menarik.
- Masukkan Call to Action (CTA) yang jelas di bagian akhir (misalnya menyuruh pembeli klik link di bio atau WhatsApp).
- Sertakan minimal 5 hashtag populer dan strategis di bagian bawah caption.
- Berikan ringkasan benefit/highlights singkat dari jenis varian tersebut (misal "Hard Sell", "Edukasi", "Storytelling").`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: promptText,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            captions: {
              type: Type.ARRAY,
              description: "Daftar 3 varian caption media sosial",
              items: {
                type: Type.OBJECT,
                properties: {
                  variant: { type: Type.INTEGER, description: "Nomor varian (1, 2, atau 3)" },
                  caption: { type: Type.STRING, description: "Isi teks caption pemasaran bahasa Indonesia yang lengkap dengan emoji dan hashtag" },
                  highlights: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                    description: "1-2 kata kunci keunggulan gaya caption ini (misal: 'Edukasi', 'Penuh Emosi')"
                  }
                },
                required: ["variant", "caption", "highlights"]
              }
            }
          },
          required: ["captions"]
        }
      }
    });

    const outputText = response.text;
    if (outputText) {
      const parsed = JSON.parse(outputText.trim());
      if (parsed.captions && parsed.captions.length > 0) {
        return res.json(parsed);
      }
    }
    return res.json({ captions: defaultFallbacks });
  } catch (error) {
    console.error("❌ Error generating captions with Gemini:", error);
    return res.json({ captions: defaultFallbacks });
  }
});

// ==========================================
// 3. AI WEBSITE GENERATOR
// ==========================================
app.post("/api/generate-website", async (req, res) => {
  const { businessName, businessCategory, businessDescription } = req.body;

  if (!businessName) {
    return res.status(400).json({ error: "Nama Bisnis wajib diisi." });
  }

  const defaultFallbacks = {
    heroTitle: `Kreasikan Kebutuhan Anda bersama ${businessName}`,
    heroSubtitle: businessDescription || `Penyedia solusi berkualitas tinggi untuk kategori ${businessCategory || "Kebutuhan Bisnis"} yang dipercaya puluhan konsumen lokal.`,
    whatsappLink: "https://wa.me/6281234567890?text=Halo%2520saya%2520tertarik%2520dengan%2520produk%2520Anda",
    themeColor: "sky",
    features: [
      {
        icon: "ShieldCheck",
        title: "Kualitas Terjamin",
        description: "Setiap produk kami melalui proses kurasi ketat demi memastikan daya tahan terbaik untuk konsistensi bisnis."
      },
      {
        icon: "Sparkles",
        title: "Inovasi Lokal",
        description: "Dukungan penuh bahan baku nusantara premium dengan kemasan modern berkelas internasional."
      },
      {
        icon: "Truck",
        title: "Pengiriman Cepat",
        description: "Layanan logistik gesit dan packing berlapis ganda, pesanan mendarat selamat tepat di depan pintu UMKM Anda."
      }
    ],
    products: [
      {
        name: "Paket Perdana Unggulan",
        price: "Rp 150.000",
        description: "Langkah awal terbaik untuk mencoba kemudahan produk unggulan kami bergaransi resmi."
      },
      {
        name: "Paket Hemat UMKM Bangkit",
        price: "Rp 299.000",
        description: "Solusi kuantitas sedang yang sangat cocok untuk menunjang branding toko Anda sehari-hari."
      },
      {
        name: "Edisi Premium Best Seller",
        price: "Rp 550.000",
        description: "Pilihan paripurna para profesional dengan sentuhan eksklusivitas tinggi dan pengemasan istimewa."
      }
    ],
    aboutTitle: "Tentang Langkah Kami",
    aboutStory: `${businessName} lahir dari tekad kuat untuk membangun negeri, mempermudah akses produk berkualitas di bawah payung kategori ${businessCategory || "Kebutuhan Lokal"}. Berawal dari industri rumahan kecil, kami kini bangga melangkah bersama ratusan pelanggan setia yang terus menginspirasi kami berinovasi tiada ganti.`
  };

  if (!ai) {
    return res.json(defaultFallbacks);
  }

  try {
    const promptText = `Anda adalah UI/UX Copywriter dan Web Designer profesional untuk UMKM Indonesia.
Rancang konten satu halaman landing page modern (Single-Page Landing Page) dalam bahasa Indonesia untuk bisnis berikut:
- Nama Bisnis: "${businessName}"
- Kategori Bisnis: "${businessCategory || "Umum"}"
- Deskripsi Singkat Bisnis: "${businessDescription || "Menjual produk terbaik berkualitas"}"

Kembalikan respon JSON yang terstruktur persis dengan schema berikut untuk mengisi landing page dinamis di frontend. Tulis teks copywriter bahasa Indonesia yang sangat memikat, ramah, dan memotivasi pembeli.

WAJIB: Features harus tepat berisi 3 objek, dan products harus tepat berisi 3 objek produk relevan dengan bisnis ini. Tema warna harus salah satu dari: "indigo", "emerald", "amber", "rose", "cyan", "sky" (SANGAT DIREKOMENDASIKAN memilih tema "sky" atau "cyan" agar serasi dengan identitas brand warna biru muda logo Content Pilot). Tautan WhatsApp WhatsApp Link harus diformat link wa.me yang ramah dan siap kirim.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: promptText,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            heroTitle: { type: Type.STRING, description: "Slogan utama / headline landing page yang dramatis dan menarik (maksimal 7 kata)" },
            heroSubtitle: { type: Type.STRING, description: "Paragraf penjelas di bawah slogan utama yang meyakinkan pembeli (maksimal 18 kata)" },
            whatsappLink: { type: Type.STRING, description: "Tautan URL wa.me yang valid yang berisi pesan bawaan, misal: https://wa.me/628123456789?text=..." },
            themeColor: { type: Type.STRING, description: "Pilihan tema warna dominan: indigo, emerald, amber, rose, cyan, atau sky" },
            features: {
              type: Type.ARRAY,
              description: "Harus tepat 3 nilai keunggulan utama / fitur bisnis",
              items: {
                type: Type.OBJECT,
                properties: {
                  icon: { type: Type.STRING, description: "Nama Icon dari Lucide-React, pilih salah satu yang paling cocok dari: ShieldCheck, Sparkles, Truck, Heart, TrendingUp, Zap, Award, Globe, ShoppingBag" },
                  title: { type: Type.STRING, description: "Judul singkat keunggulan (misal: 'Bahan Organik')" },
                  description: { type: Type.STRING, description: "Penjelasan keunggulan (maksimal 15 kata)" }
                },
                required: ["icon", "title", "description"]
              }
            },
            products: {
              type: Type.ARRAY,
              description: "Harus tepat berisi 3 produk andalan dengan nama realistis sesuai bisnis",
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING, description: "Nama produk kreatif" },
                  price: { type: Type.STRING, description: "Harga produk terformat rupiah, misal: 'Rp 45.000' atau 'Rp 120.000'" },
                  description: { type: Type.STRING, description: "Deskripsi singkat produk yang menggugah selera/keinginan membeli" }
                },
                required: ["name", "price", "description"]
              }
            },
            aboutTitle: { type: Type.STRING, description: "Judul section Tentang Kami yang kreatif" },
            aboutStory: { type: Type.STRING, description: "Cerita inspiratif dan visi misi pendirian bisnis ini secara ramah, emosional, dan profesional (di bawah 70 kata)" }
          },
          required: ["heroTitle", "heroSubtitle", "whatsappLink", "themeColor", "features", "products", "aboutTitle", "aboutStory"]
        }
      }
    });

    const outputText = response.text;
    if (outputText) {
      const parsed = JSON.parse(outputText.trim());
      return res.json(parsed);
    }
    return res.json(defaultFallbacks);
  } catch (error) {
    console.error("❌ Error generating website context with Gemini:", error);
    return res.json(defaultFallbacks);
  }
});

// ==========================================
// VITE DEV SERVER & STABLE BUILD SETTINGS
// ==========================================
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    // Development mode
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("🚀 Vite Middleware loaded in development mode.");
  } else {
    // Production mode
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
    console.log("📦 Loaded static directory from dist/ in production mode.");
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`🌍 Content Pilot server running at http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("🔥 FAILED TO START SERVER:", err);
});
