import { 
  Sparkles, Palette, MessageSquare, Globe, ArrowRight, CheckCircle2, 
  TrendingUp, RefreshCw, Layers, LayoutDashboard, Settings, ArrowLeft 
} from 'lucide-react';
import { motion } from 'motion/react';
import { User, ActiveTab } from '../types';
import { useState, useEffect } from 'react';

interface DashboardViewProps {
  user: User;
  onNavigate: (tab: ActiveTab) => void;
  stats: {
    designsGenerated: number;
    captionsGenerated: number;
    websiteGenerated: boolean;
  };
}

export default function DashboardView({ user, onNavigate, stats }: DashboardViewProps) {
  const [completeSteps, setCompleteSteps] = useState<string[]>([]);
  const [showStats, setShowStats] = useState<boolean>(false);

  // Local storage for checklist
  useEffect(() => {
    const saved = localStorage.getItem('cp_onboarding_steps');
    if (saved) {
      try {
        setCompleteSteps(JSON.parse(saved));
      } catch (e) {}
    }
  }, []);

  const toggleStep = (stepId: string) => {
    const isCompleted = completeSteps.includes(stepId);
    let updated;
    if (isCompleted) {
      updated = completeSteps.filter(id => id !== stepId);
    } else {
      updated = [...completeSteps, stepId];
    }
    setCompleteSteps(updated);
    localStorage.setItem('cp_onboarding_steps', JSON.stringify(updated));
  };

  const steps = [
    {
      id: 'step-design',
      title: 'Unggah & Hasilkan Desain Produk',
      description: 'Isolasi objek foto produk Anda dengan template visual premium siap posting.',
      tab: 'design-studio' as ActiveTab,
      icon: Palette,
      color: 'text-blue-600 bg-blue-50/50 border-blue-100/60'
    },
    {
      id: 'step-caption',
      title: 'Tulis Caption Copywriting',
      description: 'Buat 3 variasi caption tinggi konversi disesuaikan dengan nada bicara brand Anda.',
      tab: 'captions' as ActiveTab,
      icon: MessageSquare,
      color: 'text-sky-600 bg-sky-50/50 border-sky-100/60'
    },
    {
      id: 'step-website',
      title: 'Terbitkan Landing Page Instan',
      description: 'Luncurkan website 1 halaman modern lengkap dengan katalog produk dan tombol WhatsApp.',
      tab: 'website' as ActiveTab,
      icon: Globe,
      color: 'text-blue-600 bg-blue-50/50 border-blue-100/60'
    }
  ];

  // If showing detailed statistics and checklist
  if (showStats) {
    return (
      <div className="space-y-8" id="dashboard-view-detailed">
        {/* Navigation Action Bar */}
        <div className="flex items-center justify-between pb-2">
          <button
            onClick={() => setShowStats(false)}
            className="flex items-center gap-2 text-sm font-bold text-blue-600 hover:text-blue-700 bg-blue-50 hover:bg-blue-100/80 px-4 py-2 rounded-xl border border-blue-200/40 transition-all cursor-pointer group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            Kembali ke Hub Utama
          </button>
          
          <span className="text-xs text-slate-400 font-bold tracking-widest uppercase">
            STATUS: AKTIF • MITRA PREMIUM
          </span>
        </div>

        {/* WELCOMING INTRO BANNER - Styled identical to other views */}
        <div className="bg-silhouette-white border border-slate-200/80 p-6 sm:p-8 rounded-3xl shadow-xs" id="welcome-banner">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5 mb-5">
            <div className="space-y-1">
              <h2 className="text-xl font-black text-slate-900 flex items-center gap-2.5">
                <LayoutDashboard className="h-5 w-5 text-blue-600" />
                <span className="bg-gradient-to-r from-blue-950 to-blue-700 bg-clip-text text-transparent">
                  Layanan Premium Mitra UMKM 💎
                </span>
              </h2>
              <p className="text-xs text-slate-500">
                Lacak seluruh pencapaian digital usaha Anda bersama layanan premium Content Pilot
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 bg-blue-500/10 text-blue-700 text-xs font-black rounded-full border border-blue-500/20 tracking-wide self-start sm:self-center">
              <span className="h-1.5 w-1.5 bg-blue-500 rounded-full animate-pulse" />
              ✨ PILOT AKTIF • {user.businessName.toUpperCase()}
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
            Mulai buat konten pemasaran visual mewah, copywriting bersponsor tinggi konversi, hingga landing page interaktif mewah dengan bantuan AI cerdas Content Pilot. Mudah, profesional, dan dirancang khusus untuk meningkatkan nilai jual produk Anda!
          </p>
        </div>

        {/* SUMMARY STATISTICS CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6" id="summary-tiles">
          
          {/* STAT 1: DESIGNS */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200/60 shadow-xs hover:border-blue-400/30 transition-all duration-300 flex items-center justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 w-20 h-20 bg-blue-500/5 rounded-full blur-xl pointer-events-none" />
            <div>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block">Desain Dibuat</span>
              <span className="text-3.5xl font-black text-slate-900 mt-2 block font-display tracking-tight">{stats.designsGenerated}</span>
              <span className="text-xs text-blue-600 flex items-center gap-1 mt-2.5 font-bold">
                <TrendingUp className="h-3.5 w-3.5" />
                Optimalisasi Rasio Sempurna
              </span>
            </div>
            <div className="p-4 bg-gradient-to-br from-blue-50 to-blue-100/50 border border-blue-200 text-blue-600 rounded-2xl shadow-3xs shrink-0">
              <Palette className="h-6 w-6" />
            </div>
          </div>

          {/* STAT 2: CAPTIONS */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200/60 shadow-xs hover:border-amber-400/30 transition-all duration-300 flex items-center justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 w-20 h-20 bg-amber-500/5 rounded-full blur-xl pointer-events-none" />
            <div>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block">Caption Dihasilkan</span>
              <span className="text-3.5xl font-black text-slate-900 mt-2 block font-display tracking-tight">{stats.captionsGenerated}</span>
              <span className="text-xs text-amber-600 flex items-center gap-1 mt-2.5 font-bold">
                <Sparkles className="h-3.5 w-3.5 text-amber-500 animate-pulse" />
                Tinggi Persentase Konversi
              </span>
            </div>
            <div className="p-4 bg-gradient-to-br from-amber-50 to-amber-100/50 border border-amber-200 text-amber-600 rounded-2xl shadow-3xs shrink-0">
              <MessageSquare className="h-6 w-6" />
            </div>
          </div>

          {/* STAT 3: WEBSITE */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200/60 shadow-xs hover:border-teal-400/30 transition-all duration-300 flex items-center justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 w-20 h-20 bg-blue-500/5 rounded-full blur-xl pointer-events-none" />
            <div>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block">Status Website Kami</span>
              <span className={`text-lg font-black mt-3 block font-display tracking-tight uppercase ${stats.websiteGenerated ? 'text-blue-600' : 'text-slate-500'}`}>
                {stats.websiteGenerated ? '💎 Ready & Aktif' : 'Belum Dibuat'}
              </span>
              <span className="text-xs text-slate-500 block mt-1.5 font-medium">
                {stats.websiteGenerated ? 'WhatsApp terintegrasi' : 'Hubungkan bisnis Anda'}
              </span>
            </div>
            <div className={`p-4 rounded-2xl border transition-all shrink-0 ${stats.websiteGenerated ? 'bg-gradient-to-br from-blue-50 to-blue-100/50 border-blue-200 text-blue-600 shadow-3xs' : 'bg-slate-50 border-slate-200 text-slate-400'}`}>
              <Globe className="h-6 w-6" />
            </div>
          </div>

        </div>

        {/* INTERACTIVE ONBOARDING TUTORIAL */}
        <div className="bg-white rounded-3xl border border-blue-200/40 p-8 shadow-[0_8px_30px_rgba(2,132,199,0.01)]" id="onboarding-panel">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h2 className="text-xl font-black text-slate-900 flex items-center gap-2 font-display">
                <Layers className="h-5 w-5 text-blue-500" />
                Panduan Langkah & Onboarding UMKM Premium
              </h2>
              <p className="text-sm text-slate-500 mt-1">Ikuti 3 tahapan pemasaran cerdas ini bersama Content Pilot</p>
            </div>
            
            <div className="text-sm text-slate-600 bg-blue-50/40 border border-blue-200/45 rounded-xl py-1.5 px-4 font-semibold block">
              <span className="text-blue-600 font-black">{completeSteps.length}</span> dari <span className="font-semibold">3 selesai</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {steps.map((step) => {
              const isCompleted = completeSteps.includes(step.id);
              return (
                <div 
                  key={step.id} 
                  className={`p-6 rounded-2xl border transition-all duration-350 flex flex-col justify-between ${
                    isCompleted 
                      ? 'bg-slate-50/85 border-slate-200 grayscale opacity-80' 
                      : 'bg-white border-blue-100 hover:border-amber-400/50 hover:shadow-[0_15px_30px_rgba(37,99,235,0.06)] hover:scale-[1.01]'
                  }`}
                  id={`widget-${step.id}`}
                >
                  <div>
                    <div className="flex justify-between items-start mb-5">
                      <div className={`p-3 rounded-xl border ${step.color}`}>
                        <step.icon className="h-5 w-5" />
                      </div>
                      {/* Tick box */}
                      <button
                        onClick={() => toggleStep(step.id)}
                        className={`h-6 w-6 rounded-lg border flex items-center justify-center transition-colors cursor-pointer ${
                          isCompleted 
                            ? 'bg-blue-500 border-blue-400 text-white' 
                            : 'border-slate-300 bg-white text-transparent hover:border-slate-400'
                        }`}
                        title={isCompleted ? "Tandai Belum Selesai" : "Tandai Selesai"}
                      >
                        <CheckCircle2 className="h-4 w-4" />
                      </button>
                    </div>

                    <h3 className={`font-bold text-sm ${isCompleted ? 'text-slate-400 line-through' : 'text-slate-900'}`}>
                      {step.title}
                    </h3>
                    <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-150/40 flex justify-between items-center">
                    <span className="text-[10px] uppercase tracking-wider font-semibold text-slate-400">Mulai Asisten</span>
                    <button
                      onClick={() => onNavigate(step.tab)}
                      className="text-xs text-blue-600 hover:text-blue-700 font-bold flex items-center gap-1 cursor-pointer transition-transform hover:translate-x-0.5"
                    >
                      Buka Fitur
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* BRAND INSIGHT / TIP OF THE DAY */}
        <div className="bg-gradient-to-tr from-blue-500/5 via-blue-50/30 to-sky-500/5 p-6 rounded-3xl border border-blue-200/40 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between shadow-[0_8px_30px_rgba(2,132,199,0.01)]" id="marketing-tip-box">
          <div className="flex gap-4 items-start">
            <div className="h-10 w-10 bg-blue-50/50 text-blue-600 border border-blue-200/50 rounded-full flex items-center justify-center shrink-0">
              <Sparkles className="h-5 w-5 animate-spin-slow" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-800">Tips Marketing Hari Ini: "Gunakan Model Hook AIDA"</h4>
              <p className="text-xs text-slate-600 mt-1 max-w-3xl leading-relaxed">
                Saat membuat caption, buat 3 baris pertama sangat memicu rasa penasaran (*Attention*), jelaskan kendala pelanggan (*Interest*), berikan solusi Anda (*Desire*), dan beri arahan transaksi belanja (*Action*) yang jelas.
              </p>
            </div>
          </div>
        </div>

      </div>
    );
  }

  // Otherwise, render the gorgeous minimalist menu hub of cards in the center
  const navigationCards = [
    {
      id: 'design-studio',
      title: 'AI Design Studio',
      description: 'Hapus latar belakang foto produk Anda dalam satu ketukan dengan kecerdasan buatan, lalu pasang template visual promosi premium bermutu tinggi.',
      badge: 'PRO Studio',
      badgeColor: 'bg-indigo-100 text-indigo-800 border-indigo-200',
      icon: Palette,
      iconColor: 'bg-indigo-500/10 border-indigo-200/50 text-indigo-600',
      action: () => onNavigate('design-studio'),
      isFeatured: false
    },
    {
      id: 'captions',
      title: 'Generator Caption AI',
      description: 'Hasilkan 3 variasi copywriting iklan promosi yang disesuaikan dengan nada bicara brand Anda dalam sekejap.',
      badge: 'Copywriter',
      badgeColor: 'bg-sky-100 text-sky-800 border-sky-200',
      icon: MessageSquare,
      iconColor: 'bg-sky-500/10 border-sky-200/50 text-sky-600',
      action: () => onNavigate('captions'),
      isFeatured: false
    },
    {
      id: 'website',
      title: 'Website Generator',
      description: 'Luncurkan landing page 1 halaman modern dan responsif lengkap dengan katalog produk dan tombol belanja terintegrasi WhatsApp.',
      badge: 'Instant Web',
      badgeColor: 'bg-teal-100 text-teal-800 border-teal-200',
      icon: Globe,
      iconColor: 'bg-teal-500/10 border-teal-200/50 text-teal-600',
      action: () => onNavigate('website'),
      isFeatured: false
    },
    {
      id: 'stats',
      title: 'Dashboard & Statistik',
      description: 'Pantau data perkembangan bisnis, jumlah desain, caption, dan ikuti langkah panduan onboarding premium.',
      badge: 'Status & Data',
      badgeColor: 'bg-amber-100 text-amber-800 border-amber-200',
      icon: LayoutDashboard,
      iconColor: 'bg-amber-500/10 border-amber-200/50 text-amber-600',
      action: () => setShowStats(true),
      isFeatured: false
    },
    {
      id: 'settings',
      title: 'Pengaturan Workspace',
      description: 'Perbarui profil usaha UMKM, ganti password, sesuaikan nama toko, dan integrasikan identitas visual brand Anda.',
      badge: 'Pengaturan',
      badgeColor: 'bg-slate-100 text-slate-800 border-slate-200',
      icon: Settings,
      iconColor: 'bg-slate-500/10 border-slate-200/50 text-slate-600',
      action: () => onNavigate('settings'),
      isFeatured: true
    }
  ];

  return (
    <div className="space-y-8 w-full max-w-4xl mx-auto flex flex-col items-center justify-center min-h-[75vh]" id="dashboard-hub">
      {/* Greeting Header - Centered & elegant, without any background */}
      <div className="text-center w-full max-w-3xl mx-auto py-4 px-4 select-none" id="dashboard-header-card">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-1.5 px-3.5 py-1 bg-amber-400/20 text-amber-300 text-xs font-black rounded-full border border-amber-400/30 tracking-wide uppercase mb-4 shadow-xs"
        >
          <span className="h-1.5 w-1.5 bg-amber-400 rounded-full animate-pulse shadow-[0_0_8px_#f59e0b]" />
          MITRA UMKM PRO
        </motion.div>
        
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight leading-tight drop-shadow-sm"
        >
          Halo, <span className="bg-gradient-to-r from-yellow-300 via-amber-200 to-yellow-100 bg-clip-text text-transparent drop-shadow-[0_2px_8px_rgba(245,158,11,0.15)]">{user.name}</span>! 👋
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-xs sm:text-sm text-blue-100 mt-2.5 font-bold tracking-wide"
        >
          Selamat datang di pusat kemudi pemasaran cerdas Anda bersama Content Pilot
        </motion.p>
        
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-xs sm:text-sm md:text-base text-blue-50/90 leading-relaxed font-medium mt-5 max-w-2xl mx-auto drop-shadow-xs"
        >
          Kelola seluruh kebutuhan branding, desain visual produk, penulisan promosi copywriting, hingga pembuatan landing page usaha Anda dari satu pusat kemudi cerdas. Mudah, cepat, dan otomatis meningkatkan nilai jual brand produk Anda.
        </motion.p>
      </div>

      {/* Grid of 5 Clickable Navigation Cards */}
      <motion.div 
        initial="hidden"
        animate="visible"
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: {
              staggerChildren: 0.08
            }
          }
        }}
        className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full"
        id="hub-navigation-grid"
      >
        {navigationCards.map((card) => (
          <motion.button
            key={card.id}
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 }
            }}
            whileHover={{ y: -6, scale: 1.015, boxShadow: '0 20px 40px -15px rgba(37,99,235,0.08)' }}
            transition={{ type: 'spring', damping: 15, stiffness: 300 }}
            onClick={card.action}
            className={`flex flex-col text-left p-6 sm:p-7 rounded-3xl bg-white border border-slate-200/60 shadow-xs hover:border-blue-500/30 transition-colors duration-300 cursor-pointer select-none relative group overflow-hidden ${
              card.isFeatured ? 'md:col-span-2' : ''
            }`}
            id={`hub-card-${card.id}`}
          >
            {/* Subtle background gradient light effect */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/5 rounded-full blur-2xl pointer-events-none transition-all duration-300 group-hover:bg-blue-500/10" />

            <div className="flex justify-between items-start mb-5">
              {/* Card Icon */}
              <div className={`p-3.5 rounded-2xl border ${card.iconColor} transition-transform duration-300 group-hover:scale-110`}>
                <card.icon className="w-6 h-6" />
              </div>

              {/* Card Badge */}
              <span className={`px-2.5 py-0.5 text-[10px] font-extrabold rounded-full border uppercase tracking-wider ${card.badgeColor}`}>
                {card.badge}
              </span>
            </div>

            <div className="flex-1">
              {/* Card Title */}
              <h3 className="text-lg font-black text-slate-900 tracking-tight flex items-center gap-1.5 group-hover:text-blue-600 transition-colors font-display">
                {card.title}
                <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:translate-x-1 text-blue-600" />
              </h3>

              {/* Card Description */}
              <p className="text-slate-500 mt-2.5 text-xs sm:text-sm leading-relaxed font-medium">
                {card.description}
              </p>
            </div>

            {/* Bottom active indicator hint */}
            <div className="mt-6 pt-4 border-t border-slate-100/60 flex items-center justify-between w-full">
              <span className="text-[10px] uppercase tracking-wider font-extrabold text-slate-400 group-hover:text-blue-500 transition-colors">
                Buka Modul
              </span>
              <span className="text-xs font-black text-blue-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                Mulai →
              </span>
            </div>
          </motion.button>
        ))}
      </motion.div>
    </div>
  );
}
