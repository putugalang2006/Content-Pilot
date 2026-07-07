import React, { useState, useEffect } from 'react';
import { 
  Globe, Sparkles, Phone, ShieldCheck, Sparkle, Truck, Heart, TrendingUp, Zap, 
  Award, ShoppingBag, HelpCircle, Check, Copy, Laptop, Smartphone, ExternalLink, 
  ChevronDown, ChevronUp, Image as ImageIcon, Settings, Info
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { WebsiteData, WebFeature, WebProduct } from '../types';

interface WebsiteViewProps {
  onWebsiteGenerated: (website: WebsiteData) => void;
  savedWebsite: WebsiteData | null;
}

// Icon mapper for lucide
import * as LucideIcons from 'lucide-react';

const renderLucideIcon = (iconName: string, className = "h-5 w-5") => {
  const IconComponent = (LucideIcons as any)[iconName] || LucideIcons.HelpCircle;
  return <IconComponent className={className} />;
};

const BANNER_PRESETS = [
  { name: '☕ Cafe & Food', url: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=1200&auto=format&fit=crop' },
  { name: '👟 Fashion/Sepatu', url: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1200&auto=format&fit=crop' },
  { name: '🌸 Cantik/Spa', url: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?q=80&w=1200&auto=format&fit=crop' },
  { name: '🍕 Kuliner Premium', url: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1200&auto=format&fit=crop' },
  { name: '👜 Souvenir Craft', url: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?q=80&w=1200&auto=format&fit=crop' },
  { name: '⚙️ Minimalist Slate', url: 'https://images.unsplash.com/photo-1557683316-973673baf926?q=80&w=1200&auto=format&fit=crop' }
];

const AVAILABLE_ICONS = [
  'ShieldCheck', 'Sparkles', 'Truck', 'Heart', 'TrendingUp', 'Zap', 'Award', 'Globe', 'ShoppingBag'
];

export default function WebsiteView({ onWebsiteGenerated, savedWebsite }: WebsiteViewProps) {
  // AI Form States
  const [businessName, setBusinessName] = useState('');
  const [businessCategory, setBusinessCategory] = useState('');
  const [businessDescription, setBusinessDescription] = useState('');
  const [loading, setLoading] = useState(false);
  
  // Navigation & Viewport Tabs
  const [leftNavTab, setLeftNavTab] = useState<'generate' | 'edit'>('generate');
  const [websiteData, setWebsiteData] = useState<WebsiteData | null>(savedWebsite);
  const [isPublished, setIsPublished] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [viewportMode, setViewportMode] = useState<'desktop' | 'mobile'>('desktop');

  // Accordion Expand State for Editor panel
  const [expandedSection, setExpandedSection] = useState<string | null>('banner');

  // Customized Editor parameters that sync with websiteData
  const [whatsappNumber, setWhatsappNumber] = useState('6281234567890');
  const [whatsappText, setWhatsappText] = useState('Halo saya tertarik dengan produk Anda');
  const [headerBannerText, setHeaderBannerText] = useState('🎉 Promo Spesial Hari Ini: Dapatkan Penawaran Menarik Khusus Pemesanan via WhatsApp!');
  const [headerBannerUrl, setHeaderBannerUrl] = useState('https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?q=80&w=1200&auto=format&fit=crop');
  const [showHeaderBanner, setShowHeaderBanner] = useState(true);
  const [showHeroImageBanner, setShowHeroImageBanner] = useState(true);

  // Parse details when savedWebsite props gets updated
  useEffect(() => {
    if (savedWebsite) {
      setWebsiteData(savedWebsite);
      
      const parsedNum = savedWebsite.whatsappNumber || extractWhatsappNumber(savedWebsite.whatsappLink);
      setWhatsappNumber(parsedNum);
      
      const parsedTxt = extractWhatsappText(savedWebsite.whatsappLink);
      setWhatsappText(parsedTxt);
      
      if (savedWebsite.headerBannerText !== undefined) setHeaderBannerText(savedWebsite.headerBannerText);
      if (savedWebsite.headerBannerUrl !== undefined) setHeaderBannerUrl(savedWebsite.headerBannerUrl);
      if (savedWebsite.showHeaderBanner !== undefined) setShowHeaderBanner(savedWebsite.showHeaderBanner);
      if (savedWebsite.showHeroImageBanner !== undefined) setShowHeroImageBanner(savedWebsite.showHeroImageBanner);
      
      if (savedWebsite.heroTitle && !businessName) {
        setBusinessName(savedWebsite.aboutTitle?.replace("Tentang Kami ", "") || "Toko Kami");
      }
    }
  }, [savedWebsite]);

  // Extraction Utilities for WA link
  const extractWhatsappNumber = (link: string): string => {
    if (!link) return '6281234567890';
    const match = link.match(/wa\.me\/([0-9]+)/);
    return match ? match[1] : '6281234567890';
  };

  const extractWhatsappText = (link: string): string => {
    if (!link) return 'Halo saya tertarik dengan produk Anda';
    try {
      if (link.includes('?')) {
        const urlSegments = link.split('?');
        const searchParams = new URLSearchParams(urlSegments[1]);
        return searchParams.get('text') || 'Halo saya tertarik dengan produk Anda';
      }
      return 'Halo saya tertarik dengan produk Anda';
    } catch (e) {
      const match = link.match(/text=([^&]+)/);
      return match ? decodeURIComponent(match[1]) : 'Halo saya tertarik dengan produk Anda';
    }
  };

  const getFormattedWhatsappLink = (num: string, text: string) => {
    const cleanNum = num.replace(/[^0-9]/g, '');
    let formattedNum = cleanNum;
    if (formattedNum.startsWith('0')) {
      formattedNum = '62' + formattedNum.substring(1);
    } else if (!formattedNum.startsWith('62') && formattedNum.length > 5) {
      formattedNum = '62' + formattedNum;
    }
    return `https://wa.me/${formattedNum || '6281234567890'}?text=${encodeURIComponent(text)}`;
  };

  const handleGenerate = async () => {
    if (!businessName) return;

    setLoading(true);
    try {
      const response = await fetch('/api/generate-website', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          businessName,
          businessCategory,
          businessDescription
        })
      });

      const data = await response.json();
      
      // Enrich data with premium banner and custom fields natively
      const enrichedData: WebsiteData = {
        ...data,
        showHeaderBanner: true,
        headerBannerText: '🎉 Promo Spesial: Hubungi WhatsApp Kami dan Peroleh Penawaran Menarik Eksklusif Hari Ini!',
        showHeroImageBanner: true,
        headerBannerUrl: 'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?q=80&w=1200&auto=format&fit=crop',
        whatsappNumber: extractWhatsappNumber(data.whatsappLink),
      };

      setWebsiteData(enrichedData);
      onWebsiteGenerated(enrichedData);
      
      setWhatsappNumber(enrichedData.whatsappNumber || '6281234567890');
      setWhatsappText(extractWhatsappText(data.whatsappLink));
      setHeaderBannerText(enrichedData.headerBannerText || '');
      setHeaderBannerUrl(enrichedData.headerBannerUrl || '');
      setShowHeaderBanner(true);
      setShowHeroImageBanner(true);
      
      // Auto toggle to editors tab so user immediately sees customization tools!
      setLeftNavTab('edit');
    } catch (e) {
      console.error(e);
      // Fallback
      const fallback: WebsiteData = {
        heroTitle: `Kreasikan Kebutuhan Anda bersama ${businessName}`,
        heroSubtitle: businessDescription || `Penyedia layanan produk terbaik khusus kategori ${businessCategory || "Modern"} tepercaya di Indonesia.`,
        whatsappLink: getFormattedWhatsappLink(whatsappNumber, whatsappText),
        whatsappNumber: whatsappNumber,
        showHeaderBanner: true,
        headerBannerText: '🎉 Promo Spesial Hari Ini: Dapatkan Penawaran Menarik Khusus Pemesanan via WhatsApp!',
        showHeroImageBanner: true,
        headerBannerUrl: 'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?q=80&w=1200&auto=format&fit=crop',
        themeColor: "emerald",
        features: [
          { icon: "ShieldCheck", title: "Kualitas Terjamin", description: "Bahan murni lolos uji mutu." },
          { icon: "Sparkles", title: "Inovasi Cerdas", description: "Dukungan desainer lokal berpengalaman." },
          { icon: "Truck", title: "Pengiriman Instan", description: "Packing rapi ganda aman dan garansi pecah." }
        ],
        products: [
          { name: "Paket Perdana Unggulan", price: "Rp 150.000", description: "Langkah terbaik mencoba kualitas." },
          { name: "Paket Menengah Hemat", price: "Rp 299.000", description: "Sangat pas menunjang harian Anda." },
          { name: "Edisi Premium Eksklusif", price: "Rp 499.000", description: "Pilihan paripurna kemasan spesial." }
        ],
        aboutTitle: "Langkah Pendirian Kami",
        aboutStory: `${businessName} berkomitmen mempermudah akses produk terbaik untuk kalangan UMKM Indonesia secara ramah, konsisten, dan berdaya guna tinggi.`
      };
      setWebsiteData(fallback);
      onWebsiteGenerated(fallback);
      setLeftNavTab('edit');
    } finally {
      setLoading(false);
    }
  };

  // Live Sync Mutations
  const updateField = (field: string, value: any) => {
    if (!websiteData) return;
    const updated = { ...websiteData, [field]: value };
    setWebsiteData(updated);
    onWebsiteGenerated(updated);
  };

  const handleWhatsappNumberChange = (num: string) => {
    setWhatsappNumber(num);
    if (!websiteData) return;
    const updatedLink = getFormattedWhatsappLink(num, whatsappText);
    const updated = { 
      ...websiteData, 
      whatsappNumber: num,
      whatsappLink: updatedLink 
    };
    setWebsiteData(updated);
    onWebsiteGenerated(updated);
  };

  const handleWhatsappTextChange = (text: string) => {
    setWhatsappText(text);
    if (!websiteData) return;
    const updatedLink = getFormattedWhatsappLink(whatsappNumber, text);
    const updated = { 
      ...websiteData, 
      whatsappLink: updatedLink 
    };
    setWebsiteData(updated);
    onWebsiteGenerated(updated);
  };

  const handleToggleBanner = (show: boolean) => {
    setShowHeaderBanner(show);
    if (!websiteData) return;
    const updated = { ...websiteData, showHeaderBanner: show };
    setWebsiteData(updated);
    onWebsiteGenerated(updated);
  };

  const handleToggleHeroBanner = (show: boolean) => {
    setShowHeroImageBanner(show);
    if (!websiteData) return;
    const updated = { ...websiteData, showHeroImageBanner: show };
    setWebsiteData(updated);
    onWebsiteGenerated(updated);
  };

  const handleHeaderBannerTextChange = (text: string) => {
    setHeaderBannerText(text);
    if (!websiteData) return;
    const updated = { ...websiteData, headerBannerText: text };
    setWebsiteData(updated);
    onWebsiteGenerated(updated);
  };

  const handleHeaderBannerUrlChange = (url: string) => {
    setHeaderBannerUrl(url);
    if (!websiteData) return;
    const updated = { ...websiteData, headerBannerUrl: url };
    setWebsiteData(updated);
    onWebsiteGenerated(updated);
  };

  const handleBannerFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onload = (event) => {
        const base64Data = event.target?.result as string;
        handleHeaderBannerUrlChange(base64Data);
      };
      reader.readAsDataURL(file);
    }
  };

  const updateFeature = (index: number, featureField: string, value: any) => {
    if (!websiteData) return;
    const updatedFeatures = [...websiteData.features];
    updatedFeatures[index] = { ...updatedFeatures[index], [featureField]: value };
    const updated = { ...websiteData, features: updatedFeatures };
    setWebsiteData(updated);
    onWebsiteGenerated(updated);
  };

  const updateProduct = (index: number, productField: string, value: any) => {
    if (!websiteData) return;
    const updatedProducts = [...websiteData.products];
    updatedProducts[index] = { ...updatedProducts[index], [productField]: value };
    const updated = { ...websiteData, products: updatedProducts };
    setWebsiteData(updated);
    onWebsiteGenerated(updated);
  };

  const getThemeClass = (color: string) => {
    switch (color) {
      case 'blue':
        return {
          bg: 'bg-blue-600 hover:bg-blue-500',
          bgGradient: 'from-blue-950 via-slate-900 to-slate-950',
          text: 'text-blue-400',
          border: 'border-blue-500/20',
          badge: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
          card: 'border-blue-500/5 hover:border-blue-500/10'
        };
      case 'indigo':
        return {
          bg: 'bg-indigo-600 hover:bg-indigo-500',
          bgGradient: 'from-indigo-950 via-slate-900 to-slate-950',
          text: 'text-indigo-400',
          border: 'border-indigo-500/20',
          badge: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
          card: 'border-indigo-500/5 hover:border-indigo-500/10'
        };
      case 'emerald':
        return {
          bg: 'bg-emerald-600 hover:bg-emerald-500',
          bgGradient: 'from-emerald-950 via-slate-900 to-slate-950',
          text: 'text-emerald-400',
          border: 'border-emerald-500/20',
          badge: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
          card: 'border-emerald-500/5 hover:border-emerald-500/10'
        };
      case 'amber':
        return {
          bg: 'bg-amber-600 hover:bg-amber-500',
          bgGradient: 'from-amber-950 via-slate-900 to-slate-950',
          text: 'text-amber-400',
          border: 'border-amber-500/20',
          badge: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
          card: 'border-amber-500/5 hover:border-amber-500/10'
        };
      case 'rose':
        return {
          bg: 'bg-rose-600 hover:bg-rose-500',
          bgGradient: 'from-rose-950 via-slate-900 to-slate-950',
          text: 'text-rose-400',
          border: 'border-rose-500/20',
          badge: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
          card: 'border-rose-500/5 hover:border-rose-500/10'
        };
      case 'cyan':
        return {
          bg: 'bg-cyan-600 hover:bg-cyan-500',
          bgGradient: 'from-cyan-950 via-slate-900 to-slate-950',
          text: 'text-cyan-400',
          border: 'border-cyan-500/20',
          badge: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
          card: 'border-cyan-500/5 hover:border-cyan-500/10'
        };
      case 'sky':
        return {
          bg: 'bg-sky-600 hover:bg-sky-500',
          bgGradient: 'from-sky-950 via-slate-900 to-slate-950',
          text: 'text-sky-400',
          border: 'border-sky-500/20',
          badge: 'bg-sky-500/10 text-sky-400 border-sky-500/20',
          card: 'border-sky-500/5 hover:border-sky-500/10'
        };
      default: // blue
        return {
          bg: 'bg-blue-600 hover:bg-blue-500',
          bgGradient: 'from-blue-950 via-slate-900 to-slate-950',
          text: 'text-blue-400',
          border: 'border-blue-500/20',
          badge: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
          card: 'border-blue-500/5 hover:border-blue-500/10'
        };
    }
  };

  const getSimulatedSubdomain = () => {
    if (!websiteData) return '';
    const cleanName = (businessName || 'toko').toLowerCase().replace(/[^a-z0-9]/g, '');
    return `${cleanName}.pilotfly.link`;
  };

  const handleCopyLink = () => {
    const link = `https://${getSimulatedSubdomain()}`;
    navigator.clipboard.writeText(link);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const toggleSection = (section: string) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-fade-in" id="website-view">
      
      {/* LEFT COLUMN: WIZARD FORM / EDITOR TAB SWITCHER */}
      <div className="lg:col-span-4 space-y-6">
        
        {/* Tab switcher if website data is ready */}
        {websiteData && (
          <div className="flex bg-slate-100 rounded-xl p-1 border border-slate-200">
            <button
              type="button"
              onClick={() => setLeftNavTab('generate')}
              className={`flex-1 py-2 text-xs font-black rounded-lg transition-all cursor-pointer ${leftNavTab === 'generate' ? 'bg-white text-slate-800 shadow-xs' : 'text-slate-500 hover:text-slate-850'}`}
            >
              🪄 Generator AI
            </button>
            <button
              type="button"
              onClick={() => setLeftNavTab('edit')}
              className={`flex-1 py-2 text-xs font-black rounded-lg transition-all cursor-pointer ${leftNavTab === 'edit' ? 'bg-white text-slate-850 shadow-xs' : 'text-slate-500 hover:text-slate-850'}`}
            >
              ✏️ Edit Website
            </button>
          </div>
        )}

        <div className="bg-silhouette-white border border-slate-200/80 p-6 rounded-3xl space-y-6 shadow-xs" id="website-wizard-panel">
          
          <AnimatePresence mode="wait">
            {leftNavTab === 'generate' ? (
              // AI GENERATOR PANEL
              <motion.div
                key="ai-generator-panel"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-5 text-left"
              >
                <div className="space-y-1">
                  <h2 className="text-xl font-black text-slate-900 flex items-center gap-2">
                    <Globe className="h-5 w-5 text-blue-600" />
                    Web Generator
                  </h2>
                  <p className="text-xs text-slate-500">
                    Gunakan mesin cerdas AI untuk merancang copywriting kelas dunia khusus bagi toko Anda dalam hitungan detik.
                  </p>
                </div>

                {/* 1. BUSINESS NAME */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-400 selector-label uppercase tracking-widest" htmlFor="biz-name">Nama Bisnis / Toko</label>
                  <input
                    id="biz-name"
                    type="text"
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    placeholder="Contoh: Kopi Susu Pak Budi"
                    className="w-full p-3 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 transition-all font-medium"
                    required
                  />
                </div>

                {/* 2. BUSINESS CATEGORY */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-400 selector-label uppercase tracking-widest" htmlFor="biz-cat">Kategori Produk</label>
                  <input
                    id="biz-cat"
                    type="text"
                    value={businessCategory}
                    onChange={(e) => setBusinessCategory(e.target.value)}
                    placeholder="Contoh: Makanan & Minuman / Sepatu Kulit"
                    className="w-full p-3 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 transition-all font-medium"
                  />
                </div>

                {/* 3. WHATSAPP NUMBER PRESET */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-400 selector-label uppercase tracking-widest" htmlFor="biz-wa">Nomor WhatsApp Usaha</label>
                  <div className="relative">
                    <span className="absolute left-3 top-3.5 text-xs text-slate-400 font-extrabold">+62</span>
                    <input
                      id="biz-wa"
                      type="text"
                      value={whatsappNumber.startsWith('62') ? whatsappNumber.substring(2) : whatsappNumber}
                      onChange={(e) => handleWhatsappNumberChange('62' + e.target.value.replace(/^62/, '').replace(/^0/, ''))}
                      placeholder="81234567890"
                      className="w-full pl-11 pr-3 py-3 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 transition-all font-mono font-bold"
                    />
                  </div>
                  <p className="text-[10px] text-slate-400 leading-tight">Melalui nomor ini, pembeli langsung terhubung via formulir otomatis pesan terintegrasi.</p>
                </div>

                {/* 4. SHORT DESCRIPTION */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-400 selector-label uppercase tracking-widest" htmlFor="biz-desc">Deskripsi Singkat Usaha</label>
                  <textarea
                    id="biz-desc"
                    value={businessDescription}
                    onChange={(e) => setBusinessDescription(e.target.value)}
                    placeholder="Deskripsikan keunggulan, cita rasa, produk andalan, dan asal mulanya..."
                    className="w-full min-h-[100px] p-3 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500/20 transition-all font-medium leading-relaxed"
                  />
                </div>

                {/* ACTION BUTTON */}
                <button
                  onClick={handleGenerate}
                  disabled={!businessName || loading}
                  className="w-full py-3.5 px-4 bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 disabled:from-teal-600/30 disabled:to-emerald-600/30 text-white font-extrabold rounded-xl text-xs tracking-wider shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer select-none"
                >
                  {loading ? (
                    <>
                      <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Merancang Website Impian...
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4 text-white fill-white" />
                      Buat Website Sekarang
                    </>
                  )}
                </button>
              </motion.div>
            ) : (
              // MANUAL WEBSITE CONTENT EDITOR
              <motion.div
                key="manual-editor-panel"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-4 text-left font-sans"
              >
                <div className="space-y-0.5 border-b border-slate-100 pb-3">
                  <span className="text-xs font-black text-rose-500 uppercase tracking-wider flex items-center gap-1">
                    <Settings className="w-3.5 h-3.5" />
                    Fine-Tuning Editor
                  </span>
                  <p className="text-[10px] text-slate-500">Sesuaikan kata-kata, tata letak, banner, dan harga produk seketika.</p>
                </div>

                {/* ACCORDION 1: PROMO BANNER & THEME */}
                <div className="border border-slate-200 rounded-2xl overflow-hidden shadow-2xs">
                  <button
                    type="button"
                    onClick={() => toggleSection('banner')}
                    className="w-full p-3.5 bg-slate-50 flex items-center justify-between text-xs font-bold text-slate-800 hover:bg-slate-100 cursor-pointer"
                  >
                    <span className="flex items-center gap-2">
                      <ImageIcon className="w-4 h-4 text-blue-500" />
                      📢 Banner Header & Tema
                    </span>
                    {expandedSection === 'banner' ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>

                  {expandedSection === 'banner' && (
                    <div className="p-4 bg-white border-t border-slate-150 space-y-4 text-xs">
                      
                      {/* Announcement bar toggle */}
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between">
                          <label className="text-[10.5px] font-black text-slate-500 uppercase tracking-widest block">Tampilkan Banner Promo</label>
                          <input 
                            type="checkbox" 
                            checked={showHeaderBanner} 
                            onChange={(e) => handleToggleBanner(e.target.checked)}
                            className="h-4 w-4 rounded border-slate-300 accent-sky-600 cursor-pointer"
                          />
                        </div>
                        {showHeaderBanner && (
                          <input 
                            type="text" 
                            value={headerBannerText} 
                            onChange={(e) => handleHeaderBannerTextChange(e.target.value)}
                            placeholder="Tulis pesan pengumuman/promo..."
                            className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800"
                          />
                        )}
                      </div>

                      {/* Hero background image toggle */}
                      <div className="space-y-1.5 border-t border-slate-100 pt-3">
                        <div className="flex items-center justify-between">
                          <label className="text-[10.5px] font-black text-slate-500 uppercase tracking-widest block">BANNER WEBSITE</label>
                          <input 
                            type="checkbox" 
                            checked={showHeroImageBanner} 
                            onChange={(e) => handleToggleHeroBanner(e.target.checked)}
                            className="h-4 w-4 rounded border-slate-300 accent-sky-600 cursor-pointer"
                          />
                        </div>
                        {showHeroImageBanner && (
                          <div className="space-y-3 pt-1">
                            
                            {/* Modern Local Device File Uploader */}
                            <div className="space-y-1.5">
                              <label className="text-[9.5px] text-slate-400 font-bold uppercase tracking-wider block">Unggah dari Perangkat:</label>
                              <div className="flex items-center gap-3">
                                {headerBannerUrl && headerBannerUrl.startsWith('data:image/') ? (
                                  <div className="relative h-12 w-20 rounded-lg overflow-hidden border border-slate-200 shrink-0 bg-slate-100">
                                    <img src={headerBannerUrl} alt="Preview" className="h-full w-full object-cover" />
                                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                                      <span className="text-[8px] font-black text-white uppercase tracking-wider">AKTIF</span>
                                    </div>
                                  </div>
                                ) : (
                                  <div className="h-12 w-20 rounded-lg border-2 border-dashed border-slate-200 flex items-center justify-center shrink-0 bg-slate-50 text-slate-400">
                                    <ImageIcon className="w-5 h-5" />
                                  </div>
                                )}
                                <label className="flex-1 flex flex-col items-center justify-center py-2 px-3 border border-slate-250 rounded-xl bg-white hover:bg-slate-50 text-slate-700 font-semibold text-xs cursor-pointer text-center shadow-3xs transition-all active:scale-98">
                                  <span>📁 Pilih Gambar Lokal</span>
                                  <span className="text-[8.5px] text-slate-400 font-normal mt-0.5">PNG, JPG, JPEG, WEBP</span>
                                  <input 
                                    type="file" 
                                    accept="image/*" 
                                    onChange={handleBannerFileChange} 
                                    className="hidden" 
                                  />
                                </label>
                              </div>
                            </div>

                            {/* Separator */}
                            <div className="flex items-center gap-2 py-1">
                              <div className="h-[1px] bg-slate-150 flex-1"></div>
                              <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Atau Alamat URL</span>
                              <div className="h-[1px] bg-slate-150 flex-1"></div>
                            </div>

                            <div className="space-y-1">
                              <input 
                                type="text" 
                                value={headerBannerUrl.startsWith('data:image/') ? '' : headerBannerUrl} 
                                onChange={(e) => handleHeaderBannerUrlChange(e.target.value)}
                                placeholder={headerBannerUrl.startsWith('data:image/') ? "👉 [Menggunakan file lokal unggahan]" : "URL Gambar Banner (Unsplash/Imgur)"}
                                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-mono text-slate-650 focus:outline-none focus:border-teal-500 focus:bg-white"
                              />
                            </div>
                            
                            {/* Preset picker */}
                            <label className="text-[9.5px] text-slate-400 font-bold uppercase tracking-wider block">Atau pilih latar bawaan kami:</label>
                            <div className="grid grid-cols-2 gap-1.5">
                              {BANNER_PRESETS.map((p) => (
                                <button
                                  key={p.name}
                                  type="button"
                                  onClick={() => handleHeaderBannerUrlChange(p.url)}
                                  className={`p-1.5 border text-[9.5px] font-extrabold rounded bg-slate-50 hover:bg-slate-100 text-left truncate flex items-center gap-1 cursor-pointer ${headerBannerUrl === p.url ? 'border-blue-500 bg-blue-50 text-blue-850' : 'border-slate-250 text-slate-600'}`}
                                >
                                  {p.name}
                                </button>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Theme color picker */}
                      <div className="space-y-1.5 border-t border-slate-100 pt-3">
                        <label className="text-[10.5px] font-black text-slate-500 uppercase tracking-widest block">Pilihan Nuansa Warna Website</label>
                        <div className="grid grid-cols-6 gap-1">
                          {['indigo', 'blue', 'emerald', 'amber', 'rose', 'sky'].map((color) => (
                            <button
                              key={color}
                              type="button"
                              onClick={() => updateField('themeColor', color)}
                              className={`py-1.5 text-[9.5px] font-black rounded-md border text-center uppercase cursor-pointer transition-colors ${
                                websiteData?.themeColor === color 
                                  ? 'border-blue-500 bg-blue-50 text-blue-850 font-black' 
                                  : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-550'
                              }`}
                            >
                              {color.substring(0, 3)}
                            </button>
                          ))}
                        </div>
                      </div>

                    </div>
                  )}
                </div>

                {/* ACCORDION 2: WHATSAPP INTEGRATION */}
                <div className="border border-slate-200 rounded-2xl overflow-hidden shadow-2xs">
                  <button
                    type="button"
                    onClick={() => toggleSection('whatsapp')}
                    className="w-full p-3.5 bg-slate-50 flex items-center justify-between text-xs font-bold text-slate-800 hover:bg-slate-100 cursor-pointer"
                  >
                    <span className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-emerald-500" />
                      📞 Kontak WhatsApp Toko
                    </span>
                    {expandedSection === 'whatsapp' ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>

                  {expandedSection === 'whatsapp' && (
                    <div className="p-4 bg-white border-t border-slate-150 space-y-3.5 text-xs">
                      
                      {/* WhatsApp Phone */}
                      <div className="space-y-1">
                        <label className="text-[10px] font-black text-slate-550 uppercase tracking-widest block">No. HP Pelanggan</label>
                        <div className="relative">
                          <span className="absolute left-3 top-2.5 text-xs text-slate-400 font-extrabold">+62</span>
                          <input 
                            type="text" 
                            value={whatsappNumber.startsWith('62') ? whatsappNumber.substring(2) : whatsappNumber} 
                            onChange={(e) => handleWhatsappNumberChange('62' + e.target.value.replace(/^62/, '').replace(/^0/, ''))}
                            placeholder="8123456789"
                            className="w-full pl-11 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-lg font-mono font-bold text-xs"
                          />
                        </div>
                      </div>

                      {/* WhatsApp Message Template */}
                      <div className="space-y-1">
                        <label className="text-[10px] font-black text-slate-550 uppercase tracking-widest block">Pesan Pembuka Otomatis (Template)</label>
                        <textarea 
                          value={whatsappText} 
                          onChange={(e) => handleWhatsappTextChange(e.target.value)}
                          className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs leading-relaxed"
                          rows={2}
                          placeholder="Contoh: Halo saya tertarik pesan produk Anda..."
                        />
                        <span className="text-[9px] text-slate-400 block pb-1 leading-normal">
                          Tips: Pesan ini otomatis terisi di layar HP pembeli begitu mereka mengklik tombol Hubungi Kami.
                        </span>
                      </div>

                    </div>
                  )}
                </div>

                {/* ACCORDION 3: HERO & STORY COPY */}
                <div className="border border-slate-200 rounded-2xl overflow-hidden shadow-2xs">
                  <button
                    type="button"
                    onClick={() => toggleSection('hero')}
                    className="w-full p-3.5 bg-slate-50 flex items-center justify-between text-xs font-bold text-slate-800 hover:bg-slate-100 cursor-pointer"
                  >
                    <span className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-blue-500" />
                      ✨ Slogan & Profil Toko
                    </span>
                    {expandedSection === 'hero' ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>

                  {expandedSection === 'hero' && (
                    <div className="p-4 bg-white border-t border-slate-150 space-y-3 text-xs">
                      
                      <div className="space-y-1">
                        <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest block">Judul Headline Teratas</label>
                        <input 
                          type="text" 
                          value={websiteData?.heroTitle || ''} 
                          onChange={(e) => updateField('heroTitle', e.target.value)}
                          className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-bold"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest block">Subjudul Deskripsi Hero</label>
                        <textarea 
                          value={websiteData?.heroSubtitle || ''} 
                          onChange={(e) => updateField('heroSubtitle', e.target.value)}
                          className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs leading-normal"
                          rows={3}
                        />
                      </div>

                      <div className="space-y-1 border-t border-slate-100 pt-2">
                        <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest block">Judul Tentang Kami</label>
                        <input 
                          type="text" 
                          value={websiteData?.aboutTitle || ''} 
                          onChange={(e) => updateField('aboutTitle', e.target.value)}
                          className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest block">Kisah & Visi Toko</label>
                        <textarea 
                          value={websiteData?.aboutStory || ''} 
                          onChange={(e) => updateField('aboutStory', e.target.value)}
                          className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs leading-relaxed"
                          rows={3}
                        />
                      </div>

                    </div>
                  )}
                </div>

                {/* ACCORDION 4: 3 FEATURES */}
                <div className="border border-slate-200 rounded-2xl overflow-hidden shadow-2xs">
                  <button
                    type="button"
                    onClick={() => toggleSection('features')}
                    className="w-full p-3.5 bg-slate-50 flex items-center justify-between text-xs font-bold text-slate-800 hover:bg-slate-100 cursor-pointer"
                  >
                    <span className="flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-blue-600" />
                      ⭐ 3 Keunggulan Bisnis
                    </span>
                    {expandedSection === 'features' ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>

                  {expandedSection === 'features' && (
                    <div className="p-4 bg-white border-t border-slate-150 space-y-4 text-xs">
                      {websiteData?.features.map((f, idx) => (
                        <div key={idx} className="space-y-2 p-3 bg-slate-50 rounded-xl border border-slate-200">
                          <span className="text-[9.5px] font-black tracking-widest text-blue-600 uppercase">KEUNGGULAN #{idx + 1}</span>
                          
                          <div className="grid grid-cols-2 gap-2">
                            <div>
                              <label className="text-[9px] font-bold text-slate-400 block mb-0.5">Judul</label>
                              <input 
                                type="text" 
                                value={f.title} 
                                onChange={(e) => updateFeature(idx, 'title', e.target.value)}
                                className="w-full p-2 bg-white border border-slate-250 rounded-md text-xs font-bold"
                              />
                            </div>
                            <div>
                              <label className="text-[9px] font-bold text-slate-400 block mb-0.5">Icon Lucide-React</label>
                              <select 
                                value={f.icon} 
                                onChange={(e) => updateFeature(idx, 'icon', e.target.value)}
                                className="w-full p-1.5 bg-white border border-slate-250 rounded-md text-xs cursor-pointer font-semibold text-slate-750"
                              >
                                {AVAILABLE_ICONS.map((ic) => (
                                  <option key={ic} value={ic}>{ic}</option>
                                ))}
                              </select>
                            </div>
                          </div>

                          <div>
                            <label className="text-[9px] font-bold text-slate-400 block mb-0.5">Penjelasan Singkat</label>
                            <input 
                              type="text" 
                              value={f.description} 
                              onChange={(e) => updateFeature(idx, 'description', e.target.value)}
                              className="w-full p-2 bg-white border border-slate-250 rounded-md text-xs"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* ACCORDION 5: 3 PRODUCTS */}
                <div className="border border-slate-200 rounded-2xl overflow-hidden shadow-2xs">
                  <button
                    type="button"
                    onClick={() => toggleSection('products')}
                    className="w-full p-3.5 bg-slate-50 flex items-center justify-between text-xs font-bold text-slate-800 hover:bg-slate-100 cursor-pointer"
                  >
                    <span className="flex items-center gap-2">
                      <ShoppingBag className="w-4 h-4 text-violet-500" />
                      🎁 3 Produk Unggulan & Harga
                    </span>
                    {expandedSection === 'products' ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>

                  {expandedSection === 'products' && (
                    <div className="p-4 bg-white border-t border-slate-150 space-y-4 text-xs font-sans">
                      {websiteData?.products.map((p, idx) => (
                        <div key={idx} className="space-y-2 p-3 bg-slate-50 rounded-xl border border-slate-200">
                          <span className="text-[9.5px] font-black tracking-widest text-rose-600 uppercase">PRODUK ANDALAN #{idx + 1}</span>
                          
                          <div className="grid grid-cols-2 gap-2">
                            <div>
                              <label className="text-[9px] font-bold text-slate-400 block mb-0.5">Nama Produk</label>
                              <input 
                                type="text" 
                                value={p.name} 
                                onChange={(e) => updateProduct(idx, 'name', e.target.value)}
                                className="w-full p-2 bg-white border border-slate-250 rounded-md text-xs font-extrabold"
                              />
                            </div>
                            <div>
                              <label className="text-[9px] font-bold text-slate-400 block mb-0.5">Harga Rupiah</label>
                              <input 
                                type="text" 
                                value={p.price} 
                                onChange={(e) => updateProduct(idx, 'price', e.target.value)}
                                className="w-full p-2 bg-white border border-slate-250 rounded-md text-xs font-bold font-mono text-blue-600"
                              />
                            </div>
                          </div>

                          <div>
                            <label className="text-[9px] font-bold text-slate-400 block mb-0.5">Slogan / Deskripsi Pembelian</label>
                            <input 
                              type="text" 
                              value={p.description} 
                              onChange={(e) => updateProduct(idx, 'description', e.target.value)}
                              className="w-full p-2 bg-white border border-slate-250 rounded-md text-xs"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

              </motion.div>
            )}
          </AnimatePresence>

        </div>

        {/* DOMAIN DEPLOYMENT WIDGET (ONLY IF SAVED/GENERATED) */}
        {websiteData && (
          <div className="bg-silhouette-white border border-slate-200/80 p-6 rounded-3xl space-y-4 shadow-xs animate-fade-in" id="domain-deployment-panel">
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400">Penerbitan (Hosting / Domain)</h3>
            
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 text-left">
              <div>
                <span className="text-sm font-bold text-slate-800">Status Publikasi</span>
                <p className="text-xs text-slate-550 mt-0.5">{isPublished ? 'Website Anda mengudara secara real-time' : 'Draft lokal (hanya pratinjau)'}</p>
              </div>

              {/* Toggle switch for isPublished */}
              <button
                type="button"
                onClick={() => setIsPublished(!isPublished)}
                className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${isPublished ? 'bg-blue-600' : 'bg-slate-200'}`}
              >
                <span
                  className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${isPublished ? 'translate-x-5' : 'translate-x-0'}`}
                />
              </button>
            </div>

            {/* Simulated Domain URL box */}
            <div className="space-y-1.5 pt-1 text-left">
              <span className="text-[10px] text-slate-400 font-bold block">Tautan Bagikan</span>
              <div className="bg-slate-50 p-2.5 border border-slate-200 rounded-xl flex items-center justify-between">
                <span className="text-xs text-slate-650 select-all font-mono">
                  {isPublished ? `https://${getSimulatedSubdomain()}` : '(Buka Publikasi)'}
                </span>

                <button
                  disabled={!isPublished}
                  onClick={handleCopyLink}
                  className="p-1.5 rounded-lg border border-slate-200 bg-white text-slate-400 disabled:opacity-40 hover:text-slate-700 hover:border-slate-300 transition-colors cursor-pointer"
                >
                  {copiedLink ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* RIGHT COLUMN: PREVIEW VIEWPORT FRAME */}
      <div className="lg:col-span-8 flex flex-col justify-start">
        <div className="bg-silhouette-white border border-slate-200/80 rounded-3xl overflow-hidden flex-1 flex flex-col justify-between shadow-xs" id="website-preview-stage">
          
          {/* VIEWPORT CONTROLLER TOP BAR */}
          <div className="p-3.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
            <div className="flex items-center gap-1.5 animate-pulse">
              <span className="h-3 w-3 rounded-full bg-rose-400" />
              <span className="h-3 w-3 rounded-full bg-amber-400" />
              <span className="h-3 w-3 rounded-full bg-emerald-400" />
              <span className="text-xs font-mono text-slate-500 ml-2 select-none">
                {websiteData ? `PRATINJAU: ${getSimulatedSubdomain()}` : 'MENUNGGU DATA...'}
              </span>
            </div>

            {/* Viewport switch: Mobile / Desktop */}
            {websiteData && (
              <div className="flex bg-white rounded-xl p-0.5 border border-slate-200 shrink-0 shadow-3xs">
                <button
                  onClick={() => setViewportMode('desktop')}
                  className={`p-1.5 rounded-lg transition-colors cursor-pointer ${viewportMode === 'desktop' ? 'bg-blue-600 text-white shadow-xs font-bold' : 'text-slate-400 hover:text-slate-600'}`}
                >
                  <Laptop className="h-3.5 w-3.5" />
                </button>
                <button
                  onClick={() => setViewportMode('mobile')}
                  className={`p-1.5 rounded-lg transition-colors cursor-pointer ${viewportMode === 'mobile' ? 'bg-blue-600 text-white shadow-xs font-bold' : 'text-slate-400 hover:text-slate-600'}`}
                >
                  <Smartphone className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </div>

          <div className="flex-1 bg-slate-50/50 p-4 sm:p-6 flex items-center justify-center min-h-[440px]">
            <AnimatePresence mode="wait">
              {loading ? (
                // SKELETON WIREFRAME FOR WEBSITE LOADER
                <motion.div
                  key="skeleton"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="w-full max-w-xl bg-white rounded-2xl border border-slate-200 p-6 space-y-6 animate-pulse shadow-xs"
                >
                  <div className="flex justify-between">
                    <div className="h-5 bg-slate-200 rounded w-1/4" />
                    <div className="h-5 bg-slate-200 rounded w-16" />
                  </div>
                  <div className="space-y-3 pt-6 text-center">
                    <div className="h-6 bg-slate-200 rounded w-2/3 mx-auto" />
                    <div className="h-4 bg-slate-200 rounded w-4/5 mx-auto" />
                  </div>
                  <div className="h-10 bg-slate-200 rounded-lg w-1/3 mx-auto" />
                  <div className="grid grid-cols-3 gap-3 pt-6">
                    <div className="h-16 bg-slate-200 rounded-lg" />
                    <div className="h-16 bg-slate-200 rounded-lg" />
                    <div className="h-16 bg-slate-200 rounded-lg" />
                  </div>
                </motion.div>
              ) : !websiteData ? (
                // EMPTY FEEDBACK SETUP
                <motion.div
                  key="empty"
                  className="text-center max-w-md p-6 p-y-4 flex flex-col items-center justify-center h-full"
                >
                  <div className="h-14 w-14 bg-slate-50 border border-slate-200 rounded-2xl flex items-center justify-center text-slate-400 mb-2">
                    <Globe className="h-6 w-6 text-slate-400" />
                  </div>
                  <h4 className="text-sm font-bold text-slate-800">Harap Lengkapi Profil Toko Anda</h4>
                  <p className="text-xs text-slate-500 leading-relaxed max-w-sm">
                    Hasilkan landing page 1 halaman instan tepercaya dalam hitungan detik. Isikan detail usaha di kolom sebelah kiri dan ketuk tombol "Buat Website AI".
                  </p>
                </motion.div>
              ) : (
                // REAL LIVE SIMULATION WEBPAGE
                <motion.div
                  key="results"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                  className={`w-full bg-slate-950 border border-slate-800 rounded-2xl overflow-y-auto max-h-[500px] shadow-2xl transition-all ${viewportMode === 'mobile' ? 'max-w-[320px]' : 'max-w-4xl'}`}
                >
                  {(() => {
                    const theme = getThemeClass(websiteData.themeColor);
                    return (
                      <div className="text-slate-100 font-sans leading-normal selection:bg-slate-100 selection:text-slate-950 select-none text-left" id="live-simulated-landing">
                        
                        {/* 0. PROMO ANNOUNCEMENT BANNER BAR AT TOP */}
                        {websiteData.showHeaderBanner && (
                          <div className={`py-2 px-4 text-center text-[10px] font-black tracking-wide text-white flex items-center justify-center gap-2 relative bg-gradient-to-r ${
                            websiteData.themeColor === 'emerald' ? 'from-emerald-600 to-teal-600' :
                            websiteData.themeColor === 'amber' ? 'from-amber-500 to-orange-500' :
                            websiteData.themeColor === 'rose' ? 'from-rose-500 to-pink-500' :
                            websiteData.themeColor === 'cyan' ? 'from-cyan-500 to-blue-500' :
                            websiteData.themeColor === 'sky' ? 'from-sky-500 to-teal-500' :
                            'from-teal-600 to-emerald-600'
                          } shadow-sm border-b border-white/10`}>
                            <Sparkle className="w-3.5 h-3.5 shrink-0 animate-spin text-yellow-300" />
                            <span className="leading-tight">{websiteData.headerBannerText || headerBannerText}</span>
                          </div>
                        )}

                        {/* 1. NAVBAR OF LANDING */}
                        <div className="flex items-center justify-between p-4 border-b border-slate-900 bg-slate-950 sticky top-0 z-10">
                          <span className="text-sm font-black tracking-tight text-white flex items-center gap-1.5 uppercase">
                            <span className={`h-2.5 w-2.5 rounded-full`} style={{ backgroundColor: `var(--color-${websiteData.themeColor}-500)` }} />
                            {businessName || 'Toko Kami'}
                          </span>
                          <a 
                            href={websiteData.whatsappLink}
                            target="_blank"
                            rel="noreferrer"
                            className={`py-1 px-2.5 text-[10px] font-bold rounded-lg border border-slate-800 flex items-center gap-1 hover:text-white transition-colors`}
                          >
                            <Phone className="h-3 w-3 text-emerald-400" />
                            <span>WhatsApp</span>
                          </a>
                        </div>
 
                        {/* 2. HERO SECTION STYLE (WITH CORRESPONDING BACKGROUND BANNER OPTION) */}
                        <div 
                          className={`p-6 sm:p-10 text-center relative border-b border-teal-950/20 bg-gradient-to-b ${theme.bgGradient}`}
                          style={websiteData.showHeroImageBanner && websiteData.headerBannerUrl ? {
                            backgroundImage: `linear-gradient(to bottom, rgba(15, 23, 42, 0.75) 20%, rgba(15, 23, 42, 0.96)), url(${websiteData.headerBannerUrl})`,
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                          } : undefined}
                        >
                          <div className="absolute inset-0 bg-slate-950/40 pointer-events-none" />
                          <div className="relative z-10 max-w-xl mx-auto space-y-4">
                            <span className={`inline-block px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider ${theme.badge}`}>
                              {businessCategory || 'UMKM Nusantara'}
                            </span>
                            <h1 className="text-xl sm:text-2xl font-black tracking-tight text-white leading-tight">
                              {websiteData.heroTitle}
                            </h1>
                            <p className="text-slate-300 text-xs leading-relaxed max-w-lg mx-auto font-medium">
                              {websiteData.heroSubtitle}
                            </p>
                            <div className="pt-2">
                              <a
                                href={websiteData.whatsappLink}
                                target="_blank"
                                rel="noreferrer"
                                className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold text-slate-950 transition-all ${theme.bg} text-white shadow-lg cursor-pointer hover:scale-[1.02]`}
                              >
                                <span>Pesan via WhatsApp</span>
                                <ExternalLink className="h-3.5 w-3.5 text-white" />
                              </a>
                            </div>
                          </div>
                        </div>

                        {/* 3. FEATURING ADVANTAGES LIST */}
                        <div className="p-6 bg-slate-950 border-b border-slate-900">
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            {websiteData.features.map((f, idx) => (
                              <div key={idx} className={`p-4 bg-slate-900/40 border rounded-xl flex items-start gap-3 ${theme.card}`}>
                                <div className={`p-1.5 rounded-lg border shrink-0 ${theme.badge}`}>
                                  {renderLucideIcon(f.icon, "h-4 w-4")}
                                </div>
                                <div className="space-y-1">
                                  <h4 className="text-xs font-bold text-slate-100">{f.title}</h4>
                                  <p className="text-[10px] text-slate-400 leading-normal">{f.description}</p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* 4. PRODUCTS CATALOG GRID */}
                        <div className="p-6 bg-slate-950 border-b border-slate-900 space-y-4">
                          <div className="text-center">
                            <span className="text-[9px] font-bold uppercase tracking-widest text-slate-500">Katalog Kami</span>
                            <h3 className="text-sm font-bold text-slate-100 mt-1">Pilihan Produk Andalan</h3>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            {websiteData.products.map((p, idx) => (
                              <div key={idx} className="bg-slate-900/20 border border-slate-900 rounded-xl p-4 flex flex-col justify-between hover:bg-slate-900/40 transition-colors">
                                <div>
                                  <div className="flex justify-between items-start gap-2 mb-2">
                                    <h4 className="text-xs font-bold text-slate-200 line-clamp-1">{p.name}</h4>
                                    <span className={`text-[10px] font-black shrink-0 ${theme.text}`}>{p.price}</span>
                                  </div>
                                  <p className="text-[9px] text-slate-400 leading-relaxed line-clamp-3">{p.description}</p>
                                </div>
                                
                                <a 
                                  href={websiteData.whatsappLink}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="w-full mt-4 py-1.5 px-3 bg-slate-950 hover:bg-slate-800 border border-slate-800 text-slate-300 text-[10px] font-semibold rounded-lg text-center transition-colors block"
                                >
                                  Tanyakan Stok
                                </a>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* 5. ABOUT STORY EXTEMPORE */}
                        <div className="p-6 bg-slate-950 border-b border-slate-900">
                          <div className="max-w-xl mx-auto text-center space-y-2">
                            <h3 className="text-xs font-extrabold text-slate-200">{websiteData.aboutTitle}</h3>
                            <p className="text-[10px] text-slate-400 leading-relaxed italic">
                              "{websiteData.aboutStory}"
                            </p>
                          </div>
                        </div>

                        {/* 6. CALL TO ACTION INTERACTIVE RIPPLE */}
                        <div className="p-8 text-center bg-slate-950 relative overflow-hidden">
                          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.03),transparent_70%)]" />
                          <div className="relative z-10 space-y-3.5">
                            <h3 className="text-xs font-bold text-white">Butuh Informasi Lebih Lengkap?</h3>
                            <p className="text-[10px] text-slate-500 max-w-sm mx-auto leading-relaxed">Hubungi admin toko kami di WhatsApp untuk mendapatkan konsultasi langsung penawaran produk yang optimal.</p>
                            
                            <a
                              href={websiteData.whatsappLink}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1.5 py-2 px-4 bg-emerald-500/10 hover:bg-emerald-500/15 border border-emerald-500/20 rounded-xl text-xs font-bold text-emerald-400 transition-colors cursor-pointer"
                            >
                              <Phone className="h-3.5 w-3.5" />
                              <span>Hubungi Admin di WhatsApp</span>
                            </a>
                          </div>
                        </div>

                        {/* 7. FOOTER */}
                        <div className="p-4 bg-slate-950 border-t border-slate-900 text-center select-none">
                          <p className="text-[9px] text-slate-650">&copy; 2026 {businessName || 'Toko Kami'}. Hak cipta dilindungi undang-undang. Dibuat gratis via Content Pilot.</p>
                        </div>

                      </div>
                    );
                  })()}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>

    </div>
  );
}
