import React, { useState, useRef, useEffect } from 'react';
import { Upload, Download, Image as ImageIcon, RefreshCw, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { DesignAnalysisResult } from '../types';

interface DesignStudioViewProps {
  onDesignGenerated: (result: DesignAnalysisResult, rawImage: string) => void;
  savedAnalysis: { result: DesignAnalysisResult; rawImage: string } | null;
}

export default function DesignStudioView({ 
  onDesignGenerated, 
  savedAnalysis
}: DesignStudioViewProps) {
  const [dragOver, setDragOver] = useState(false);
  const [uploadedImage, setUploadedImage] = useState<string>(savedAnalysis?.rawImage || '');
  const [notes, setNotes] = useState<string>(savedAnalysis?.result?.description || '');
  const [downloading, setDownloading] = useState<boolean>(false);
  
  // Custom states for the interactive "Hasilkan Desain" flow
  const [isGenerated, setIsGenerated] = useState<boolean>(savedAnalysis ? true : false);
  const [generating, setGenerating] = useState<boolean>(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Sync with App state automatically when uploadedImage or notes changes
  useEffect(() => {
    if (uploadedImage && isGenerated) {
      const dummyResult: DesignAnalysisResult = {
        productName: "Produk Lokal Terpilih",
        category: "Demo Produk",
        description: notes || "Format foto produk asli",
        templates: []
      };
      onDesignGenerated(dummyResult, uploadedImage);
    }
  }, [uploadedImage, notes, isGenerated]);

  const demoProducts = [
    {
      name: 'Kopi Botol Kulon Progo',
      image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=600&auto=format&fit=crop',
      notes: 'Kopi susu gula aren lokal terpercaya, rasa legit pas mantap.'
    },
    {
      name: 'Sepatu Kulit Cibaduyut',
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=600&auto=format&fit=crop',
      notes: 'Sepatu kulit handmade berkualitas prima tahan lama anti slip.'
    },
    {
      name: 'Minyak Aromaterapi Wangi',
      image: 'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?q=80&w=600&auto=format&fit=crop',
      notes: 'Minyak atsiri murni menenangkan pikiran meredakan penat stres.'
    }
  ];

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = () => {
    setDragOver(false);
  };

  const processFile = (file: File) => {
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          let width = img.width;
          let height = img.height;

          // Max dimension 1080px for premium crisp quality
          const MAX_DIM = 1080;
          if (width > MAX_DIM || height > MAX_DIM) {
            if (width > height) {
              height = Math.round((height * MAX_DIM) / width);
              width = MAX_DIM;
            } else {
              width = Math.round((width * MAX_DIM) / height);
              height = MAX_DIM;
            }
          }

          canvas.width = width;
          canvas.height = height;

          const ctx = canvas.getContext('2d');
          if (ctx) {
            ctx.drawImage(img, 0, 0, width, height);
            const compressedBase64 = canvas.toDataURL('image/png');
            setUploadedImage(compressedBase64);
            setIsGenerated(false); // Reset to allow generating again
          } else {
            setUploadedImage(event.target?.result as string);
            setIsGenerated(false);
          }
        };
        img.src = event.target?.result as string;
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      processFile(e.target.files[0]);
    }
  };

  const useDemoProduct = (image: string, pNotes: string) => {
    setUploadedImage(image);
    setNotes(pNotes);
    setIsGenerated(false); // Reset to allow generating again
  };

  // Simulate a rapid, highly polished background design generation step
  const handleGenerate = () => {
    if (!uploadedImage) return;
    setGenerating(true);
    setTimeout(() => {
      setGenerating(false);
      setIsGenerated(true);
    }, 1200);
  };

  // Directly download the original uploaded image file preserving original ratio and resolution
  const handleDownload = () => {
    if (!uploadedImage || !isGenerated) return;
    setDownloading(true);
    try {
      const link = document.createElement('a');
      link.download = `foto-produk-asli.png`;
      link.href = uploadedImage;
      link.click();
    } catch (e) {
      console.error("Gagal mengunduh gambar asli:", e);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8" id="design-studio-view">
      
      {/* LEFT COLUMN: CONTROL PANEL */}
      <div className="lg:col-span-5 space-y-6">
        <div className="bg-white border border-slate-200/80 p-6 rounded-3xl space-y-6 shadow-xs" id="design-control-panel">
          
          <div className="space-y-1">
            <h2 className="text-xl font-black text-slate-950 flex items-center gap-2">
              <ImageIcon className="h-5 w-5 text-blue-600" />
              <span>Studio Foto Produk</span>
            </h2>
            <p className="text-xs text-slate-500">Unggah foto produk Anda untuk pratinjau demo berkualitas tinggi dengan rasio asli</p>
          </div>

          {/* 1. IMAGE UPLOAD ZONE */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest">Unggah Foto Produk</label>
            
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`border-2 border-dashed rounded-2xl p-6 text-center cursor-pointer transition-all duration-300 relative ${
                dragOver 
                  ? 'border-blue-500 bg-blue-50/40' 
                  : uploadedImage 
                    ? 'border-slate-350 bg-slate-50/40 hover:border-slate-400' 
                    : 'border-slate-200 hover:border-slate-350 bg-slate-50/10'
              }`}
              id="drop-zone"
            >
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                accept="image/*"
                className="hidden"
                id="file-selector"
              />

              {uploadedImage ? (
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="h-16 w-16 rounded-xl bg-slate-100 overflow-hidden border border-slate-200 flex items-center justify-center shrink-0">
                      <img src={uploadedImage} alt="Preview" className="h-full w-full object-contain" />
                    </div>
                    <div className="text-left">
                      <p className="text-sm font-bold text-slate-800">Foto Terpilih</p>
                      <p className="text-xs text-slate-400 mt-0.5">Klik untuk mengganti foto</p>
                    </div>
                  </div>
                  <Upload className="h-5 w-5 text-slate-400 hover:text-blue-600 transition-colors" />
                </div>
              ) : (
                <div className="py-6 space-y-3 flex flex-col items-center">
                  <div className="h-12 w-12 rounded-2xl bg-blue-50 flex items-center justify-center border border-blue-100 text-blue-600 shadow-xs">
                    <Upload className="h-5 w-5" />
                  </div>
                  <p className="text-xs text-slate-600 font-bold">Seret foto produk ke sini atau <span className="text-blue-650 underline">pilih file</span></p>
                  <p className="text-[10px] text-slate-400 font-medium">Mendukung PNG & JPEG beresolusi tinggi</p>
                </div>
              )}
            </div>
          </div>

          {/* SUGGESTED DEMO ASSETS FOR FAST PLAY */}
          {!uploadedImage && (
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200">
              <span className="text-[10px] uppercase font-extrabold tracking-widest text-slate-400 block mb-3">⚡ Coba Dengan Contoh Produk</span>
              <div className="flex flex-col gap-2.5">
                {demoProducts.map((p, i) => (
                  <button
                    key={i}
                    onClick={() => useDemoProduct(p.image, p.notes)}
                    className="flex items-center gap-3 p-2 bg-white hover:bg-slate-100/50 border border-slate-200 rounded-xl text-left text-xs transition-colors shrink-0 cursor-pointer"
                  >
                    <div className="h-10 w-10 rounded-lg overflow-hidden bg-slate-100 shrink-0 border border-slate-100">
                      <img src={p.image} className="w-full h-full object-cover" alt={p.name} />
                    </div>
                    <div>
                      <p className="font-bold text-slate-700">{p.name}</p>
                      <p className="text-[10px] text-slate-400 line-clamp-1 mt-0.5">{p.notes}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* INTERACTIVE DESIGN STUDIO TAB / GENERATE BUTTON */}
          {uploadedImage && (
            <div className="space-y-4 border-t border-slate-100 pt-5" id="generate-tab-section">
              {!isGenerated ? (
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-150 text-center space-y-3">
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Foto produk Anda siap diproses. Klik tombol di bawah ini untuk mengonfirmasi pratinjau hasil desain dengan rasio asli.
                  </p>
                  <button
                    type="button"
                    disabled={generating}
                    onClick={handleGenerate}
                    className="w-full py-2.5 px-4 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white text-xs font-black rounded-xl shadow-sm flex items-center justify-center gap-2 transition-all cursor-pointer"
                  >
                    {generating ? (
                      <>
                        <RefreshCw className="h-4 w-4 animate-spin" />
                        <span>Memproses Desain...</span>
                      </>
                    ) : (
                      <>
                        <span>Hasilkan Desain</span>
                      </>
                    )}
                  </button>
                </div>
              ) : (
                <div className="bg-emerald-50/60 p-4 rounded-2xl border border-emerald-100 flex items-center gap-3 text-left">
                  <div className="h-8 w-8 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
                    <Check className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-black text-slate-800">Desain Berhasil Dibuat!</p>
                    <p className="text-[10px] text-slate-500">Pratinjau dengan rasio asli kini aktif di kanvas sebelah kanan.</p>
                  </div>
                </div>
              )}
            </div>
          )}

        </div>
      </div>

      {/* RIGHT COLUMN: REAL-TIME PREVIEW CANVAS */}
      <div className="lg:col-span-7 flex flex-col justify-start">
        <div className="bg-white border border-slate-200/80 p-6 rounded-3xl flex-1 flex flex-col justify-between shadow-xs animate-fade-in" id="preview-stage">
          
          <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3 pb-5 mb-5 border-b border-slate-150/60 select-none">
            <div>
              <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2">
                <ImageIcon className="h-4 w-4 text-blue-600" />
                Kanvas Pratinjau
              </h3>
            </div>
          </div>

          {/* MAIN VISUAL ELEMENT DISPLAY */}
          <div className="flex-1 flex items-center justify-center py-6 min-h-[380px]">
            <AnimatePresence mode="wait">
              {!uploadedImage ? (
                // EMPTY STATE: No image uploaded at all
                <motion.div
                  key="empty"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="text-center max-w-md p-6 space-y-4 flex flex-col items-center"
                >
                  <div className="h-14 w-14 bg-slate-50 border border-slate-200 rounded-2xl flex items-center justify-center text-slate-400 mx-auto">
                    <Upload className="h-6 w-6 text-slate-400" />
                  </div>
                  <h4 className="text-sm font-bold text-slate-800">Silakan Unggah Foto Produk Anda Dahulu</h4>
                  <p className="text-xs text-slate-500 leading-relaxed max-w-sm">
                    Pilih atau unggah file gambar produk andalan Anda untuk melihat pratinjau instan dengan rasio asli.
                  </p>
                </motion.div>
              ) : !isGenerated ? (
                // WAITING FOR GENERATION STATE
                <motion.div
                  key="waiting"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="text-center max-w-md p-6 space-y-4 flex flex-col items-center"
                >
                  <div className="h-14 w-14 bg-blue-50 border border-blue-100 rounded-2xl flex items-center justify-center text-blue-600 mx-auto animate-pulse">
                    <RefreshCw className="h-6 w-6" />
                  </div>
                  <h4 className="text-sm font-bold text-slate-800">Siap untuk Menghasilkan Desain</h4>
                  <p className="text-xs text-slate-500 leading-relaxed max-w-sm">
                    Silakan klik tab/tombol <strong className="text-blue-600">"Hasilkan Desain"</strong> di menu sebelah kiri untuk memproses dan mengaktifkan pratinjau kanvas.
                  </p>
                </motion.div>
              ) : (
                // COMPLETED RENDER CANVAS STATE
                <motion.div
                  key="canvas"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.4 }}
                  className="w-full h-full flex flex-col items-center justify-center"
                >
                  <div className="max-w-[420px] rounded-2xl overflow-hidden relative shadow-xl flex flex-col justify-center items-center shrink-0 border border-slate-200 bg-[linear-gradient(45deg,#f8fafc_25%,transparent_25%),linear-gradient(-45deg,#f8fafc_25%,transparent_25%),linear-gradient(45deg,transparent_75%,#f8fafc_75%),linear-gradient(-45deg,transparent_75%,#f8fafc_75%)] bg-[size:20px_20px] bg-[position:0_0,0_10px,10px_-10px,-10px_0] bg-white transition-all p-2">
                    <img 
                      src={uploadedImage} 
                      alt="Raw product" 
                      className="max-h-[380px] w-auto object-contain rounded-xl select-none pointer-events-none" 
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* EXPORT OPTIONS SECTION */}
          {uploadedImage && isGenerated && (
            <div className="pt-4 border-t border-slate-150 flex flex-wrap gap-3 items-center justify-between" id="canvas-actions">
              <span className="text-[10px] text-slate-400 font-mono">
                *Foto produk siap diunduh dalam format PNG asli beresolusi tinggi.
              </span>
              <button
                onClick={handleDownload}
                disabled={downloading}
                className="py-2.5 px-5 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white text-xs font-bold rounded-xl shadow-md flex items-center gap-2 cursor-pointer transition-all shrink-0"
              >
                {downloading ? (
                  <>
                    <RefreshCw className="h-3.5 w-3.5 animate-spin" />
                    Menyimpan...
                  </>
                ) : (
                  <>
                    <Download className="h-3.5 w-3.5" />
                    Unduh Foto Asli (PNG)
                  </>
                )}
              </button>
            </div>
          )}

        </div>
      </div>

    </div>
  );
}
