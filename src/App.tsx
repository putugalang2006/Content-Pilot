import React, { useState, useEffect } from 'react';
import { 
  Menu, X, ChevronDown, ChevronRight, LogOut, Palette, MessageSquare, Globe, 
  Settings, LayoutDashboard, Sparkles, Plus, Check, RefreshCw
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { User, ActiveTab, DesignAnalysisResult, CaptionVariant, WebsiteData } from './types';

// Import newly created subcomponents
import ContentPilotLogo from './components/ContentPilotLogo';
import LoginScreen from './components/LoginScreen';
import DashboardView from './components/DashboardView';
import DesignStudioView from './components/DesignStudioView';
import CaptionsView from './components/CaptionsView';
import WebsiteView from './components/WebsiteView';
import SettingsView from './components/SettingsView';

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState<ActiveTab>('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  // Core stats to track for UMKM gamification/analytics dashboard
  const [designsGenerated, setDesignsGenerated] = useState(0);
  const [captionsGenerated, setCaptionsGenerated] = useState(0);
  const [websiteGenerated, setWebsiteGenerated] = useState(false);

  // App-wide cached AI analyses to feed across views
  const [savedAnalysis, setSavedAnalysis] = useState<{ result: DesignAnalysisResult; rawImage: string } | null>(null);
  const [savedCaptions, setSavedCaptions] = useState<CaptionVariant[] | null>(null);
  const [savedWebsite, setSavedWebsite] = useState<WebsiteData | null>(null);

  // 1. Initial Load checks for localStorage
  useEffect(() => {
    const cachedUser = localStorage.getItem('cp_session_user');
    if (cachedUser) {
      try {
        setUser(JSON.parse(cachedUser));
      } catch (e) {}
    }

    const savedDesigns = localStorage.getItem('cp_stat_designs');
    if (savedDesigns) setDesignsGenerated(parseInt(savedDesigns));

    const savedCaptionsStat = localStorage.getItem('cp_stat_captions');
    if (savedCaptionsStat) setCaptionsGenerated(parseInt(savedCaptionsStat));

    const savedWebStat = localStorage.getItem('cp_stat_website');
    if (savedWebStat) setWebsiteGenerated(savedWebStat === 'true');

    // Retrieve cached AI outputs to maintain flawless seamless UX
    const cachedAnalysis = localStorage.getItem('cp_cache_analysis');
    const cachedRawImage = localStorage.getItem('cp_cache_rawimage');
    if (cachedAnalysis && cachedRawImage) {
      try {
        setSavedAnalysis({
          result: JSON.parse(cachedAnalysis),
          rawImage: cachedRawImage
        });
      } catch (e) {}
    }

    const cachedCaps = localStorage.getItem('cp_cache_captions');
    if (cachedCaps) {
      try {
        setSavedCaptions(JSON.parse(cachedCaps));
      } catch (e) {}
    }

    const cachedWeb = localStorage.getItem('cp_cache_website');
    if (cachedWeb) {
      try {
        setSavedWebsite(JSON.parse(cachedWeb));
      } catch (e) {}
    }

  }, []);

  // 2. Authentication handlers
  const handleLoginSuccess = (loggedInUser: User) => {
    setUser(loggedInUser);
    localStorage.setItem('cp_session_user', JSON.stringify(loggedInUser));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('cp_session_user');
    // Keep stats on machine but wipe session
    setUserDropdownOpen(false);
  };

  const handleUserUpdate = (updatedUser: User) => {
    setUser(updatedUser);
    localStorage.setItem('cp_session_user', JSON.stringify(updatedUser));
  };

  // 3. AI Generation Success Callbacks
  const handleDesignGenerated = (result: DesignAnalysisResult, rawImage: string) => {
    const newCount = designsGenerated + 1;
    setDesignsGenerated(newCount);
    localStorage.setItem('cp_stat_designs', newCount.toString());

    // Cache the outcome
    const analysisPayload = { result, rawImage };
    setSavedAnalysis(analysisPayload);
    localStorage.setItem('cp_cache_analysis', JSON.stringify(result));
    localStorage.setItem('cp_cache_rawimage', rawImage);
  };

  const handleCaptionsGenerated = (variantCount: number) => {
    const newCount = captionsGenerated + variantCount;
    setCaptionsGenerated(newCount);
    localStorage.setItem('cp_stat_captions', newCount.toString());
  };

  const handleWebsiteGenerated = (website: WebsiteData) => {
    setWebsiteGenerated(true);
    localStorage.setItem('cp_stat_website', 'true');

    setSavedWebsite(website);
    localStorage.setItem('cp_cache_website', JSON.stringify(website));
  };

  if (!user) {
    return <LoginScreen onLoginSuccess={handleLoginSuccess} />;
  }

  const navItems = [
    { id: 'dashboard' as ActiveTab, label: 'Dashboard', icon: LayoutDashboard },
    { id: 'design-studio' as ActiveTab, label: 'AI Design Studio', icon: Palette },
    { id: 'captions' as ActiveTab, label: 'Generator Caption', icon: MessageSquare },
    { id: 'website' as ActiveTab, label: 'Website Generator', icon: Globe },
    { id: 'settings' as ActiveTab, label: 'Pengaturan', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1e40af] via-[#3b82f6] to-[#f8fafc] text-slate-900 flex flex-col font-sans" id="app-workspace">
      
      {/* HEADER TOP NAVIGATION (Full-Width, Minimalist) */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-[16px] border-b border-white/30 shadow-[0_2px_20px_-4px_rgba(30,64,175,0.08)] select-none transition-all duration-300" id="top-bar-panel">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          
          {/* Logo Brand on Left */}
          <button 
            onClick={() => setActiveTab('dashboard')} 
            className="flex items-center gap-2.5 transition-transform hover:scale-[1.02] cursor-pointer text-left group"
          >
            <div className="relative">
              <ContentPilotLogo className="w-10 h-10 shrink-0 transition-transform duration-500 group-hover:rotate-[15deg]" textColor="text-slate-900" />
              <div className="absolute -inset-1.5 bg-blue-500/10 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
            <div className="leading-tight">
              <div className="flex items-center gap-1.5">
                <span className="text-slate-900 font-black text-xs tracking-[0.15em] block uppercase font-display bg-gradient-to-r from-slate-950 via-slate-900 to-slate-850 bg-clip-text text-transparent">Content Pilot</span>
                <span className="bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-500 text-slate-950 text-[6px] font-black px-1.5 py-0.5 rounded-full shadow-[0_1px_4px_rgba(245,158,11,0.2)] uppercase tracking-wider block border border-amber-300/30 animate-pulse">PRO</span>
              </div>
              <span className="text-[6.5px] text-blue-600 font-black uppercase tracking-[0.18em] block">NAVIGATING CREATIVITY</span>
            </div>
          </button>

          {/* Desktop Navigation Links (Center) */}
          <nav className="hidden md:flex items-center gap-1 bg-slate-100/60 p-1 rounded-full border border-slate-200/40 shadow-[inset_0_1px_2px_rgba(0,0,0,0.02)]" id="desktop-top-nav">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-2 py-2 px-4 rounded-full text-xs font-bold transition-all duration-300 cursor-pointer relative ${
                    isActive 
                      ? 'text-blue-700 font-extrabold' 
                      : 'text-slate-600 hover:text-blue-900'
                  }`}
                  id={`top-link-${item.id}`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="active-nav-tab"
                      className="absolute inset-0 bg-white rounded-full shadow-[0_2px_12px_rgba(59,130,246,0.12)] border border-blue-100/50 z-0"
                      transition={{ type: 'spring', stiffness: 350, damping: 26 }}
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-2">
                    <item.icon className={`w-4 h-4 transition-all duration-300 ${isActive ? 'scale-110 text-blue-600' : 'text-slate-400 group-hover:scale-105'}`} />
                    <span>{item.label}</span>
                  </span>
                </button>
              );
            })}
          </nav>

          {/* Right Action Widgets & Profile Dropdown */}
          <div className="flex items-center gap-3">
            
            {/* Quick Action Button (Desktop Only) */}
            {activeTab === 'dashboard' && (
              <motion.button
                whileHover={{ scale: 1.02, y: -1 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setActiveTab('design-studio')}
                className="hidden sm:flex px-4 py-2 bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 text-white text-xs font-black rounded-full hover:shadow-[0_4px_16px_rgba(59,130,246,0.25)] transition-all items-center gap-1.5 cursor-pointer shadow-md shadow-blue-500/10 border border-blue-500/10"
              >
                <Plus className="w-3.5 h-3.5" />
                Buat Konten Baru
              </motion.button>
            )}

            {/* User Profile dropdown */}
            <div className="relative">
              <motion.button
                whileHover={{ scale: 1.01 }}
                onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                className="flex items-center gap-2 p-1 px-3 py-1.5 rounded-full bg-white/70 border border-slate-200/60 backdrop-blur-md hover:bg-white hover:border-blue-300 transition-all duration-300 cursor-pointer select-none text-slate-700 shadow-xs"
                id="profile-dropdown-trigger"
              >
                <div className="h-6 w-6 rounded-full overflow-hidden shrink-0 border border-slate-200/80 shadow-xs">
                  <img src={user.avatarUrl} alt={user.name} className="h-full w-full object-cover" />
                </div>
                <span className="text-xs font-extrabold text-slate-700 hidden sm:block">{user.name}</span>
                <ChevronDown className={`h-3.5 w-3.5 text-slate-400 transition-transform duration-300 ${userDropdownOpen ? 'rotate-180' : ''}`} />
              </motion.button>

              <AnimatePresence>
                {userDropdownOpen && (
                  <>
                    <div className="fixed inset-0 z-10" onClick={() => setUserDropdownOpen(false)} />
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute right-0 mt-2 w-48 bg-white border border-slate-200 rounded-xl shadow-xl p-2.5 z-20 space-y-1 text-left"
                      id="profile-dropdown-menu"
                    >
                      <div className="px-3 py-2 border-b border-slate-100 mb-1.5">
                        <p className="text-xs font-black text-slate-800">{user.name}</p>
                        <p className="text-[10px] font-bold text-blue-600 truncate">{user.businessName}</p>
                      </div>
                      <button
                        onClick={() => {
                          setActiveTab('settings');
                          setUserDropdownOpen(false);
                        }}
                        className="w-full py-2 px-3 text-xs text-slate-700 hover:bg-slate-50 rounded-lg text-left font-medium block cursor-pointer"
                      >
                        Ubah Profil UMKM
                      </button>
                      <button
                        onClick={() => {
                          handleLogout();
                          setUserDropdownOpen(false);
                        }}
                        className="w-full py-2 px-3 text-xs text-rose-600 hover:bg-rose-50 rounded-lg text-left font-bold block cursor-pointer"
                      >
                        Keluar Akun
                      </button>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>

            {/* Mobile menu hamburger icon */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-slate-500 hover:text-slate-800 p-2 rounded-xl bg-slate-50 hover:bg-slate-100/80 border border-slate-200/40 transition-colors cursor-pointer"
              id="mobile-nav-toggle"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>

          </div>
        </div>

        {/* Mobile Dropdown Navigation Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-slate-150 bg-white overflow-hidden shadow-lg"
              id="mobile-nav-panel"
            >
              <div className="p-4 space-y-1">
                {navItems.map((item) => {
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        setActiveTab(item.id);
                        setMobileMenuOpen(false);
                      }}
                      className={`w-full flex items-center gap-3 py-3 px-4 rounded-xl text-sm font-bold text-left transition-all ${
                        isActive 
                          ? 'bg-blue-50 text-blue-600 border-l-4 border-blue-600' 
                          : 'text-slate-650 hover:bg-slate-50'
                      }`}
                    >
                      <item.icon className={`w-5 h-5 ${isActive ? 'text-blue-600' : 'text-slate-400'}`} />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* WORKSPACE CENTRAL MAIN PANEL */}
      <div className="flex-1 flex flex-col min-w-0" id="central-stage-wrapper">
        
        {/* WORKSPACE CENTRAL WORKPADS */}
        <main className="flex-1 p-6 sm:p-8 overflow-y-auto max-w-7xl w-full mx-auto" id="main-content-flow">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="h-full"
            >
              {activeTab === 'dashboard' && (
                <DashboardView 
                  user={user} 
                  onNavigate={setActiveTab} 
                  stats={{ designsGenerated, captionsGenerated, websiteGenerated }} 
                />
              )}

              {activeTab === 'design-studio' && (
                <DesignStudioView 
                  onDesignGenerated={handleDesignGenerated} 
                  savedAnalysis={savedAnalysis}
                />
              )}

              {activeTab === 'captions' && (
                <CaptionsView 
                  onCaptionsGenerated={handleCaptionsGenerated} 
                  savedCaptions={savedCaptions}
                  productContext={savedAnalysis?.result || null}
                  rawImage={savedAnalysis?.rawImage || null}
                />
              )}

              {activeTab === 'website' && (
                <WebsiteView 
                  onWebsiteGenerated={handleWebsiteGenerated} 
                  savedWebsite={savedWebsite}
                />
              )}

              {activeTab === 'settings' && (
                <SettingsView 
                  user={user} 
                  onUpdateUser={handleUserUpdate} 
                />
              )}
            </motion.div>
          </AnimatePresence>
        </main>

      </div>

    </div>
  );
}
