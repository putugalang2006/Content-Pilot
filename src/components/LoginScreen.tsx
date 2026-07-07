import React, { useState } from 'react';
import { Store, Lock, LogIn, Sparkles, AlertCircle, ArrowRight, Chrome, Facebook, Palette, MessageSquare, Globe } from 'lucide-react';
import { motion } from 'motion/react';
import { User } from '../types';
import ContentPilotLogo from './ContentPilotLogo';

interface LoginScreenProps {
  onLoginSuccess: (user: User) => void;
}

export default function LoginScreen({ onLoginSuccess }: LoginScreenProps) {
  const [businessName, setBusinessName] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!businessName || !password) {
      setError('Silakan isi Nama Usaha dan Kata Sandi Anda.');
      return;
    }
    setError('');
    setLoading(true);

    // Simulate login
    setTimeout(() => {
      setLoading(false);
      onLoginSuccess({
        email: `${businessName.toLowerCase().replace(/[^a-z0-9]/g, '') || 'umkm'}@contentpilot.id`,
        name: 'Pemilik Usaha',
        businessName: businessName,
        isLoggedIn: true,
        avatarUrl: `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(businessName)}`
      });
    }, 1200);
  };

  const handleGuestLogin = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onLoginSuccess({
        email: 'umkm.hebat@contentpilot.id',
        name: 'Pak Budi',
        businessName: 'Kopi Nusantara Barista',
        isLoggedIn: true,
        avatarUrl: 'https://api.dicebear.com/7.x/bottts/svg?seed=budi'
      });
    }, 800);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1e40af] via-[#3b82f6] to-[#f8fafc] flex items-center justify-center p-4 sm:p-8 md:p-12 lg:p-16 font-sans text-slate-800 relative overflow-hidden" id="login-page">
      
      {/* Absolute Decorative Blurred Ambient Blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-600/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-white/40 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-[30%] right-[25%] w-[35%] h-[35%] bg-blue-400/10 rounded-full blur-[100px] pointer-events-none" />

      {/* Main Container */}
      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center z-10">
        
        {/* LEFT COLUMN - BRANDING & DESCRIPTION */}
        <div className="lg:col-span-7 flex flex-col justify-center text-left space-y-6 sm:space-y-8 px-2 sm:px-4">
          
          {/* Tagline Badge Pill */}
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="self-start flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md rounded-full border border-blue-400/30 shadow-xs"
          >
            <span className="h-2 w-2 rounded-full bg-amber-400 animate-pulse shadow-[0_0_8px_#f59e0b]" />
            <span className="text-[10px] font-black text-blue-100 tracking-wider uppercase">Content Pilot • Pemasaran Cerdas AI</span>
          </motion.div>

          {/* Giant Eye-Catching Title */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-3"
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.15] font-display">
              Bikin konten, <br />
              <span className="bg-gradient-to-r from-amber-300 via-amber-200 to-amber-400 bg-clip-text text-transparent">pikat </span>
              <span className="bg-gradient-to-r from-blue-300 to-sky-200 bg-clip-text text-transparent">pembelinya.</span>
            </h1>
          </motion.div>

          {/* High-Fidelity Professional Indonesian Subtitle */}
          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-blue-100/80 text-sm sm:text-base leading-relaxed max-w-xl font-medium"
          >
            Asisten AI Pemasaran UMKM Premium terbaik untuk merancang visual produk elegan, memproduksi copywriting bersponsor tinggi konversi, serta meluncurkan landing page interaktif mewah secara instan.
          </motion.p>

          {/* Bottom features cards (Horizontal Pills like the reference image) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-wrap gap-3 pt-2"
          >
            <div className="flex items-center gap-2.5 px-4.5 py-3.5 bg-white/10 backdrop-blur-md rounded-2xl border border-blue-300/20 shadow-[0_4px_16px_rgba(37,99,235,0.03)] hover:scale-105 transition-transform duration-300">
              <div className="p-2 bg-blue-500/20 text-blue-200 rounded-xl">
                <Palette className="h-4.5 w-4.5" />
              </div>
              <span className="text-xs font-bold text-white">Studio Desain</span>
            </div>

            <div className="flex items-center gap-2.5 px-4.5 py-3.5 bg-white/10 backdrop-blur-md rounded-2xl border border-blue-300/20 shadow-[0_4px_16px_rgba(37,99,235,0.03)] hover:scale-105 transition-transform duration-300">
              <div className="p-2 bg-blue-500/20 text-blue-200 rounded-xl">
                <MessageSquare className="h-4.5 w-4.5" />
              </div>
              <span className="text-xs font-bold text-white">Copywriter AI</span>
            </div>

            <div className="flex items-center gap-2.5 px-4.5 py-3.5 bg-white/10 backdrop-blur-md rounded-2xl border border-blue-300/20 shadow-[0_4px_16px_rgba(37,99,235,0.03)] hover:scale-105 transition-transform duration-300">
              <div className="p-2 bg-blue-500/20 text-blue-200 rounded-xl">
                <Globe className="h-4.5 w-4.5" />
              </div>
              <span className="text-xs font-bold text-white">Web Portofolio</span>
            </div>
          </motion.div>

        </div>

        {/* RIGHT COLUMN - PRISTINE LUXURY LOGIN CARD */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end px-2 sm:px-4">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="w-full max-w-md bg-white/95 backdrop-blur-xl rounded-[2.5rem] border border-white/60 p-8 sm:p-10 shadow-[0_35px_70px_rgba(30,58,138,0.15),0_15px_30px_rgba(37,99,235,0.08)] relative"
            id="login-card"
          >
            {/* Card Header Section with Branding Circle */}
            <div className="flex items-center gap-3.5 mb-8">
              <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center border border-blue-100 shadow-sm shrink-0">
                <ContentPilotLogo className="w-8 h-8 filter drop-shadow-xs" textColor="text-blue-600" />
              </div>
              <div className="text-left">
                <h2 className="text-xl font-extrabold text-slate-900 tracking-tight leading-tight">Selamat Datang</h2>
                <p className="text-slate-500 text-xs">Masuk ke Platform Content Pilot</p>
              </div>
            </div>

            {/* Error Message Box */}
            {error && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-5 p-3.5 bg-rose-50 border border-rose-150 rounded-2xl flex items-start gap-2.5 text-rose-700 text-xs" 
                role="alert"
                id="error-msg-box"
              >
                <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-rose-500" />
                <span>{error}</span>
              </motion.div>
            )}

            {/* Login Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
              
              {/* Username Input */}
              <div className="space-y-1.5">
                <label className="block text-[10px] font-black text-slate-450 uppercase tracking-widest text-left" htmlFor="business-name-input">
                  USERNAME ATAU NAMA USAHA
                </label>
                <div className="relative">
                  <Store className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <input
                    id="business-name-input"
                    type="text"
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    placeholder="Contoh: Kopi Nusantara Barista"
                    className="w-full pl-11 pr-4 py-3.5 bg-slate-50/80 border border-slate-200 rounded-2xl text-xs font-semibold text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-600/10 transition-all duration-300"
                    required
                  />
                </div>
              </div>

              {/* Password Input */}
              <div className="space-y-1.5">
                <div className="flex justify-between items-center">
                  <label className="text-[10px] font-black text-slate-450 uppercase tracking-widest" htmlFor="password-input">
                    KATA SANDI
                  </label>
                  <a href="#forgot" className="text-[10px] text-blue-600 hover:text-blue-800 font-bold tracking-wide uppercase">Lupa Sandi?</a>
                </div>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <input
                    id="password-input"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Masukkan sandi Anda"
                    className="w-full pl-11 pr-4 py-3.5 bg-slate-50/80 border border-slate-200 rounded-2xl text-xs font-semibold text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-600/10 transition-all duration-300"
                    required
                  />
                </div>
              </div>

              {/* Remember Me Toggle */}
              <div className="flex items-center justify-between pt-1">
                <label className="flex items-center gap-2.5 cursor-pointer text-xs text-slate-600 font-bold select-none">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="h-4.5 w-4.5 rounded-lg border-slate-300 bg-slate-50 text-blue-600 focus:ring-offset-0 focus:ring-1 focus:ring-blue-500 checked:bg-blue-600 transition-colors"
                  />
                  <span>Ingat Sesi Masuk Saya</span>
                </label>
              </div>

              {/* Pill Shaped Luxury Action Submit Button */}
              <button
                id="login-btn"
                type="submit"
                disabled={loading}
                className="w-full py-3.5 px-6 bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-700 hover:opacity-95 disabled:opacity-65 text-white font-bold rounded-full text-xs tracking-wider uppercase transition-all duration-300 shadow-lg shadow-blue-600/20 flex items-center justify-center gap-2 cursor-pointer active:scale-98"
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    MENGHUBUNGKAN...
                  </span>
                ) : (
                  <span className="flex items-center gap-2 tracking-widest font-black">
                    MASUK WORKSPACE <ArrowRight className="h-4 w-4" />
                  </span>
                )}
              </button>
            </form>

            {/* Splitter Row */}
            <div className="my-5 flex items-center justify-between text-[10px] text-slate-400">
              <span className="h-px bg-slate-100 flex-1"></span>
              <span className="px-3 shrink-0 uppercase tracking-widest font-black text-[8px] text-slate-400">atau masuk melalui</span>
              <span className="h-px bg-slate-100 flex-1"></span>
            </div>

            {/* Social Google & Guest / Demo Login Buttons */}
            <div className="grid grid-cols-2 gap-3 mb-6">
              <button 
                type="button"
                className="flex items-center justify-center gap-2 py-2.5 px-4 bg-white border border-slate-200 hover:bg-slate-50 rounded-2xl text-[11px] font-bold text-slate-700 shadow-3xs transition-all active:scale-98 cursor-pointer"
                id="google-login-btn"
              >
                <Chrome className="h-4 w-4 text-blue-600" />
                <span>Google</span>
              </button>
              <button 
                type="button"
                onClick={handleGuestLogin}
                className="flex items-center justify-center gap-2 py-2.5 px-4 bg-blue-50 border border-blue-200 hover:bg-blue-100/50 rounded-2xl text-[11px] font-bold text-blue-700 shadow-3xs transition-all active:scale-98 cursor-pointer"
                id="guest-demo-btn"
              >
                <ArrowRight className="h-4 w-4 text-blue-600 animate-pulse" />
                <span>Akses Guest</span>
              </button>
            </div>

            {/* Motivational Quote Pastel Highlight Box */}
            <div className="p-4 bg-blue-50/70 rounded-3xl border border-blue-100 text-center">
              <p className="text-[10.5px] text-blue-800 leading-relaxed font-semibold">
                "Bisnis yang hebat dimulai dari presentasi visual yang memikat dan narasi promosi yang profesional."
              </p>
            </div>

            {/* Card Footer Brand Note */}
            <div className="text-center text-[10px] text-slate-400 mt-5 font-bold tracking-wide">
              contentpilot.id • © 2026
            </div>

          </motion.div>
        </div>

      </div>

    </div>
  );
}
