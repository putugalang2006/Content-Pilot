import { useState, useEffect } from 'react';
import { MessageSquare, Sparkles, Copy, Check, Info, FileText, ToggleLeft, ToggleRight, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CaptionVariant, DesignAnalysisResult } from '../types';

interface CaptionsViewProps {
  onCaptionsGenerated: (variantCount: number) => void;
  savedCaptions: CaptionVariant[] | null;
  productContext: DesignAnalysisResult | null;
  rawImage: string | null;
}

export default function CaptionsView({ onCaptionsGenerated, savedCaptions, productContext, rawImage }: CaptionsViewProps) {
  const [keywords, setKeywords] = useState('');
  const [tone, setTone] = useState<'Professional' | 'Casual' | 'Hard Sell' | 'Storytelling'>('Casual');
  const [useContext, setUseContext] = useState(false);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<CaptionVariant[] | null>(savedCaptions);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  // Sync keywords if context toggle is set and context is available
  useEffect(() => {
    if (useContext && productContext) {
      setKeywords(`${productContext.productName} (${productContext.category}). ${productContext.description}`);
    } else if (!useContext && productContext) {
      // Don't wipe immediately, let user edit
    }
  }, [useContext, productContext]);

  const handleGenerate = async () => {
    if (!keywords.trim()) return;

    setLoading(true);
    try {
      const response = await fetch('/api/generate-captions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          keywords: keywords,
          tone: tone,
          productContext: useContext ? productContext : null
        })
      });

      const data = await response.json();
      if (data.captions) {
        setResults(data.captions);
        onCaptionsGenerated(data.captions.length);
      }
    } catch (e) {
      console.error(e);
      // Fallback
      const fallback: CaptionVariant[] = [
        {
          variant: 1,
          caption: `✨ KEPUTUSAN TERBAIK UNTUK BRAND ANDA! ✨\n\nIngin terlihat bergengsi dan meraih untung tinggi? Produk unggulan "${keywords}" dirancang spesial dari bahan premium berkualitas ekspor untuk memenuhi ekspektasi Anda harian.\n\nTengok kelebihannya:\n✅ 100% Produk Kebanggaan Lokal\n✅ Distribusi luas seluruh nusantara\n✅ Pelayanan paska-jual bintang lima\n\nPromo cuci gudang khusus minggu ini saja! Klik link di bio kami untuk pemesanan cepat via WhatsApp admin sekarang juga! 📥\n\n#UMKM #ProdukLokal #GayaHidupModern #BanggaBuatanIndonesia #ReadyStock`,
          highlights: ["Hard Sell", "Call to Action"]
        },
        {
          variant: 2,
          caption: `🌾 Menghargai Setiap Detail Proses... 🌾\n\nKunci kenyamanan sejati terletak pada kesederhanaan yang mendukung produktivitas. Ini dia "${keywords}", sahabat setia di kala Anda memulai pagi yang sibuk hingga petang yang menenangkan.\n\nMulai rasakan sentuhan estetika kontemporer yang membaur selaras dengan dinamisme ruang kerja Anda.\n\nBagaimana Anda mengisi hari ini? Tulis respon terbaik Anda di kolom komentar ya! 👇\n\n#AestheticVibes #MindfulnessIndo #Handicraft #PecintaLokal #InspirasiHarian`,
          highlights: ["Storytelling", "Sentimental"]
        },
        {
          variant: 3,
          caption: `💼 Efisiensi Maksimal untuk Solusi Korporat & Bisnis Anda 💼\n\nMenjaga stabilitas operasional memerlukan peranti yang tepat guna. Kami bangga menghadirkan "${keywords}", platform andalan fungsional berciri mutu ketahanan profesional.\n\nInvestasikan sarana penunjang kenyamanan pelanggan Anda demi kepuasan profit jangka panjang.\n\nHubungi kantor pemasaran kami demi pemesanan volume besar bersuku bunga khusus hari ini!\n\n#B2BSolusi #KepercayaanBisnis #OperasionalHebat #ProfessionalIndo #UMKMMaju`,
          highlights: ["Profesional", "Edukatif"]
        }
      ];
      setResults(fallback);
      onCaptionsGenerated(fallback.length);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => {
      setCopiedIndex(null);
    }, 2000);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8" id="captions-view">
      
      {/* CONTROL PANEL INPUTS (LEFT) */}
      <div className="lg:col-span-4 space-y-6">
        <div className="bg-silhouette-white border border-slate-200/80 p-6 rounded-3xl space-y-6 shadow-xs" id="captions-input-panel">
          
          <h2 className="text-xl font-black text-slate-900 flex items-center gap-2">
            <MessageSquare className="h-5 w-5 text-amber-500 animate-pulse" />
            <span className="bg-gradient-to-r from-blue-950 to-blue-700 bg-clip-text text-transparent">Copywriter Premium</span>
          </h2>
          <p className="text-xs text-slate-500 -mt-3">Rancang narasi caption terbaik Anda untuk diposting ke media sosial</p>

          {/* SHARED CONTEXT TOGGLE */}
          {productContext && (
            <div className="p-4 bg-blue-50/50 rounded-2xl border border-blue-100 space-y-3 flex flex-col justify-start">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-blue-700 uppercase tracking-wider block">Gunakan Konteks Desain</span>
                <button
                  type="button"
                  onClick={() => setUseContext(!useContext)}
                  className="text-blue-600 hover:text-blue-800 transition-colors cursor-pointer"
                  style={{ cursor: "pointer" }}
                >
                  {useContext ? (
                    <ToggleRight className="h-8 w-8 text-blue-600" />
                  ) : (
                    <ToggleLeft className="h-8 w-8 text-slate-300" />
                  )}
                </button>
              </div>

              <div className="flex gap-3 items-center">
                {rawImage && (
                  <div className="h-10 w-10 bg-white border border-slate-200 rounded-xl overflow-hidden shrink-0 shadow-xs">
                    <img src={rawImage} className="w-full h-full object-contain" alt="Context mini representation" />
                  </div>
                )}
                <div>
                  <h4 className="text-xs font-bold text-slate-800 line-clamp-1">{productContext.productName}</h4>
                  <p className="text-[10px] text-slate-500 line-clamp-1 capitalize mt-0.5">{productContext.category}</p>
                </div>
              </div>
            </div>
          )}

          {/* KEYWORDS INPUT */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest" htmlFor="keyword-area">
              Kata Kunci / Deskripsi Produk
            </label>
            <textarea
              id="keyword-area"
              value={keywords}
              onChange={(e) => setKeywords(e.target.value)}
              disabled={useContext}
              placeholder="Sebutkan nama produk, bahan unggulan, promo, and keunikan khusus toko Anda..."
              className="w-full min-h-[120px] p-3 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/25 transition-all disabled:opacity-60"
              required
            />
          </div>

          {/* TONE OF VOICE DROPDOWN */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest" htmlFor="tone-select">
              Pilih Nada Bicara (Tone)
            </label>
            <select
              id="tone-select"
              value={tone}
              onChange={(e: any) => setTone(e.target.value)}
              className="w-full p-3 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:border-blue-400 transition-colors"
            >
              <option value="Casual">Santai / Akrab (Casual)</option>
              <option value="Professional">Profesional & Terpercaya (Professional)</option>
              <option value="Hard Sell">Gencar Jualan (Hard Sell)</option>
              <option value="Storytelling">Narasi Cerita (Storytelling)</option>
            </select>
          </div>

          {/* ACTION SUBMIT BUTTON */}
          <button
            onClick={handleGenerate}
            disabled={!keywords.trim() || loading}
            className="w-full py-3.5 px-4 bg-gradient-to-r from-blue-600 to-sky-600 hover:from-blue-700 hover:to-sky-700 disabled:from-blue-600/30 disabled:to-sky-600/30 text-white font-bold rounded-xl text-sm tracking-wide shadow-lg cursor-pointer transition-all flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Menulis Caption...
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4 text-white fill-white" />
                Tulis Caption AI
              </>
            )}
          </button>

        </div>
      </div>

      {/* RESULT CARDS OUTPUTS (RIGHT) */}
      <div className="lg:col-span-8 flex flex-col justify-start">
        <div className="bg-silhouette-white border border-slate-200/80 p-6 rounded-3xl flex-1 flex flex-col justify-between shadow-xs animate-fade-in" id="captions-results-stage">
          
          <div className="pb-4 mb-5 border-b border-slate-100">
            <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2">
              <FileText className="h-4 w-4 text-blue-600" />
              Teks Caption Siap Diposting
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">Gunakan tombol salin untuk memposting ke akun sosial Instagram atau Facebook Anda</p>
          </div>

          <div className="flex-1 space-y-6">
            <AnimatePresence mode="wait">
              {loading ? (
                // SKELETON OUTPUT CARDS
                <motion.div
                  key="skeleton"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-4"
                >
                  {[1, 2, 3].map((v) => (
                    <div key={v} className="bg-slate-50 border border-slate-200 p-5 rounded-2xl space-y-4 animate-pulse">
                      <div className="flex justify-between">
                        <div className="h-4 bg-slate-200 rounded w-1/4" />
                        <div className="h-4 bg-slate-200 rounded w-10" />
                      </div>
                      <div className="h-3.5 bg-slate-200 rounded w-full" />
                      <div className="h-3.5 bg-slate-200 rounded w-5/6" />
                      <div className="h-3.5 bg-slate-200 rounded w-2/3" />
                    </div>
                  ))}
                </motion.div>
              ) : !results ? (
                // EMPTY FEEDBACK STATE
                <motion.div
                  key="empty"
                  className="py-12 text-center max-w-md mx-auto space-y-4 flex flex-col items-center justify-center h-full"
                >
                  <div className="h-14 w-14 bg-slate-50 border border-slate-200 rounded-2xl flex items-center justify-center text-slate-400">
                    <MessageSquare className="h-6 w-6 text-slate-400" />
                  </div>
                  <h4 className="text-sm font-bold text-slate-800">Belum Ada Teks yang Dihasilkan</h4>
                  <p className="text-xs text-slate-500 leading-relaxed max-w-sm">
                    Silakan isi deskripsi produk di sebelah kiri dan picu tombol tulis caption pintar untuk menghasilkan variasi narasi instan bersponsor.
                  </p>
                </motion.div>
              ) : (
                // COMPLETED LIST CAPTION CARD CAROUSEL
                <motion.div
                  key="results"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  className="space-y-5"
                >
                  {results.map((c, idx) => (
                    <div 
                      key={idx} 
                      className="bg-slate-50/50 border border-slate-200/80 hover:border-slate-300 hover:bg-slate-50 rounded-2xl p-5 flex flex-col justify-between group transition-all relative"
                      id={`caption-card-${idx}`}
                    >
                      <div className="flex justify-between items-center pb-4 border-b border-slate-100 mb-4">
                        <div className="flex items-center gap-2.5">
                          <span className="h-6 w-6 bg-gradient-to-r from-blue-700 to-blue-600 text-white rounded-lg font-bold text-xs flex items-center justify-center shadow-xs">
                            {c.variant}
                          </span>
                          <span className="text-xs font-bold text-slate-800">Variasi Pilihan</span>
                        </div>

                        {/* Copy button */}
                        <button
                          onClick={() => handleCopy(c.caption, idx)}
                          className={`py-1.5 px-3 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer border ${
                            copiedIndex === idx 
                              ? 'bg-blue-600 border-blue-500 text-white shadow-xs' 
                              : 'bg-white border-slate-200 hover:bg-slate-150/60 text-slate-700'
                          }`}
                        >
                          {copiedIndex === idx ? (
                            <>
                              <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                              Tersalin!
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" />
                              Salin Teks
                            </>
                          )}
                        </button>
                      </div>

                      {/* Display format tags */}
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {c.highlights.map((h, i) => (
                          <span key={i} className="text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-lg bg-blue-50 text-blue-700 border border-blue-100 shadow-3xs">
                            {h}
                          </span>
                        ))}
                      </div>

                      {/* Preserving white spaces nicely */}
                      <div className="text-slate-750 text-xs sm:text-sm leading-relaxed whitespace-pre-wrap font-sans bg-white p-4 rounded-xl border border-slate-200/65 text-left shadow-2xs">
                        {c.caption}
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>

    </div>
  );
}
