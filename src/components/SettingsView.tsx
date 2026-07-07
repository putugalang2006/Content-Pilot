import React, { useState } from 'react';
import { Shield, Phone, Instagram, Facebook, Sparkles, Check, Save } from 'lucide-react';
import { motion } from 'motion/react';
import { User } from '../types';

interface SettingsViewProps {
  user: User;
  onUpdateUser: (updatedUser: User) => void;
}

export default function SettingsView({ user, onUpdateUser }: SettingsViewProps) {
  const [name, setName] = useState(user.name);
  const [businessName, setBusinessName] = useState(user.businessName);
  const [email, setEmail] = useState(user.email);
  const [phone, setPhone] = useState('6281234567890');
  const [instagram, setInstagram] = useState('@kopi.nusantara');
  const [facebook, setFacebook] = useState('Kopi Nusantara Hebat');
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);

    const updated: User = {
      ...user,
      name,
      businessName,
      email
    };

    onUpdateUser(updated);

    // Persist additional metadata to localStorage
    localStorage.setItem('cp_settings_phone', phone);
    localStorage.setItem('cp_settings_ig', instagram);
    localStorage.setItem('cp_settings_fb', facebook);

    setTimeout(() => {
      setSaved(false);
    }, 2000);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6" id="settings-view">
      
      <div className="bg-silhouette-white border border-slate-200/80 p-6 rounded-3xl shadow-xs" id="settings-form-card">
         
        <div className="pb-4 mb-6 border-b border-slate-100">
          <h2 className="text-xl font-black text-slate-900 flex items-center gap-2">
            <Shield className="h-5 w-5 text-blue-600" />
            Pengaturan Identitas Brand & Toko
          </h2>
          <p className="text-xs text-slate-500 mt-1">Ubah identitas default toko Anda agar desain dan landing page otomatis tersinkronisasi</p>
        </div>
 
        <form onSubmit={handleSave} className="space-y-6">
          
          {/* USER ACCOUNT SUBSECTION */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 pb-2 border-b border-slate-100">Profil Personal</h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1.5" htmlFor="user-fullname">Nama Lengkap Pemilik</label>
                <input
                  id="user-fullname"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full p-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-850 placeholder:text-slate-400 focus:outline-none focus:border-blue-500 transition-colors"
                  required
                />
              </div>
              
              <div>
                <label className="block text-xs font-bold text-slate-550 mb-1.5" htmlFor="user-email-addr">Email Terdaftar</label>
                <input
                  id="user-email-addr"
                  type="email"
                  value={email}
                  disabled
                  className="w-full p-2.5 text-xs bg-slate-100 border border-slate-200 rounded-xl text-slate-400 cursor-not-allowed select-none"
                />
              </div>
            </div>
          </div>
 
          {/* UMKM BRAND PROFILE SUBSECTION */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 pb-2 border-b border-slate-100">Identitas UMKM</h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1.5" htmlFor="brand-name-set">Nama Resmi UMKM / Toko</label>
                <input
                  id="brand-name-set"
                  type="text"
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  className="w-full p-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-850 placeholder:text-slate-400 focus:outline-none focus:border-blue-500 transition-colors"
                  required
                />
              </div>
 
              <div>
                <label className="block text-xs font-bold text-slate-550 mb-1.5" htmlFor="brand-phone-set">No. WhatsApp Bisnis (Format Internasional)</label>
                <div className="relative">
                  <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
                  <input
                    id="brand-phone-set"
                    type="text"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Contoh: 6281234567890"
                    className="w-full pl-10 pr-4 p-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-850 placeholder:text-slate-400 focus:outline-none focus:border-blue-500 transition-colors"
                  />
                </div>
              </div>
            </div>
          </div>
 
          {/* SOCIAL MEDIA HANDLES */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 pb-2 border-b border-slate-100">Sosial Media</h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1.5" htmlFor="ig-handle">Instagram Username</label>
                <div className="relative">
                  <Instagram className="absolute left-3.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
                  <input
                    id="ig-handle"
                    type="text"
                    value={instagram}
                    onChange={(e) => setInstagram(e.target.value)}
                    placeholder="@username"
                    className="w-full pl-10 pr-3 p-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-850 placeholder:text-slate-400 focus:outline-none focus:border-blue-500 transition-colors"
                  />
                </div>
              </div>
 
              <div>
                <label className="block text-xs font-bold text-slate-550 mb-1.5" htmlFor="fb-handle">Facebook Page / Profile</label>
                <div className="relative">
                  <Facebook className="absolute left-3.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
                  <input
                    id="fb-handle"
                    type="text"
                    value={facebook}
                    onChange={(e) => setFacebook(e.target.value)}
                    placeholder="Nama Halaman Facebook"
                    className="w-full pl-10 pr-3 p-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-850 placeholder:text-slate-400 focus:outline-none focus:border-blue-500 transition-colors"
                  />
                </div>
              </div>
            </div>
          </div>
 
          {/* FORM ACTION */}
          <div className="pt-4 border-t border-slate-100 flex justify-end">
            <button
              type="submit"
              className={`py-2.5 px-5 rounded-xl text-xs font-bold tracking-wide flex items-center gap-2 cursor-pointer transition-all ${
                saved 
                  ? 'bg-sky-500 text-white shadow-lg shadow-sky-500/10' 
                  : 'bg-gradient-to-r from-blue-600 to-sky-600 hover:from-blue-700 hover:to-sky-700 text-white shadow-lg shadow-blue-500/10'
              }`}
            >
              {saved ? (
                <>
                  <Check className="h-4 w-4 stroke-[2.5]" />
                  Perubahan Berhasil Disimpan!
                </>
              ) : (
                <>
                  <Save className="h-4 w-4" />
                  Simpan Perubahan
                </>
              )}
            </button>
          </div>
 
        </form>

      </div>
    </div>
  );
}
