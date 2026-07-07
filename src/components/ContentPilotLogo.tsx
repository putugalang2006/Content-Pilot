import React from 'react';

interface ContentPilotLogoProps {
  className?: string;
  showText?: boolean;
  textSize?: 'sm' | 'md' | 'lg' | 'xl';
  textColor?: string;
}

export default function ContentPilotLogo({ 
  className = 'w-12 h-12', 
  showText = false,
  textSize = 'md',
  textColor = 'text-white'
}: ContentPilotLogoProps) {
  
  const textSizes = {
    sm: {
      title: 'text-sm tracking-[0.15em] font-bold',
      tagline: 'text-[7px] tracking-[0.2em] font-medium'
    },
    md: {
      title: 'text-lg tracking-[0.18em] font-extrabold',
      tagline: 'text-[8.5px] tracking-[0.25em] font-semibold'
    },
    lg: {
      title: 'text-2xl tracking-[0.2em] font-black',
      tagline: 'text-[10px] tracking-[0.28em] font-bold'
    },
    xl: {
      title: 'text-3xl md:text-4xl tracking-[0.22em] font-black',
      tagline: 'text-[11px] md:text-12px tracking-[0.32em] font-bold'
    }
  };

  return (
    <div className={`flex flex-col items-center gap-3 ${className}`} id="content-pilot-brand-logo">
      {/* Dynamic Brand Logo SVG */}
      <svg 
        viewBox="0 0 512 280" 
        className="w-full h-auto cursor-pointer filter drop-shadow-sm transition-transform hover:scale-101"
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Blue Gradient conforming perfectly to the custom logo colors */}
          <linearGradient id="logoSkyGradient" x1="190" y1="50" x2="420" y2="210" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#bae6fd" />
            <stop offset="60%" stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#1d4ed8" />
          </linearGradient>
          <linearGradient id="logoSkyDarkGradient" x1="190" y1="50" x2="420" y2="210" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#1e3a8a" />
          </linearGradient>
          <linearGradient id="penNibGradient" x1="250" y1="120" x2="310" y2="180" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#f0f9ff" />
          </linearGradient>
          {/* Subtle glow filter */}
          <filter id="gentleLogoGlow" x="-10%" y="-10%" width="120%" height="120%" filterUnits="userSpaceOnUse">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* ========================================================
            SOARING BIRD PATHS (The "Content Pilot" Winged Silhouette)
            ======================================================== */}
        <g filter="url(#gentleLogoGlow)">
          {/* Top Wing Feather 1 (Longest back curved sweep) */}
          <path 
            d="M192 56C230 110 270 115 315 110C270 95 240 76 210 50C202 43 194 48 192 56Z" 
            fill="url(#logoSkyGradient)" 
            opacity="0.9"
          />
          {/* Major Wing Arc (Feather 2 - beautiful wing ribbing style) */}
          <path 
            d="M194 80C235 125 285 128 335 115C290 105 255 88 220 68C206 59 198 68 194 80Z" 
            fill="url(#logoSkyGradient)"
          />
          {/* Wing Feather 3 (Lower wing layering) */}
          <path 
            d="M196 104C236 140 290 142 345 123C302 115 272 98 238 85C222 79 210 90 196 104Z" 
            fill="url(#logoSkyGradient)"
          />
          {/* Bottom Wing Sweep 4 */}
          <path 
            d="M208 135C248 162 296 158 350 135C310 130 282 118 248 108C232 103 220 115 208 135Z" 
            fill="url(#logoSkyGradient)" 
            opacity="0.8"
          />
          
          {/* Bird Main Body Arc (Leading up to the head and tail) */}
          {/* Head & Beak facing right */}
          <path 
            d="M340 120C365 110 395 118 420 128L400 134C408 141 412 150 405 160C385 180 350 190 318 195C268 203 238 215 198 221C220 205 245 190 262 170C250 162 245 150 252 140C265 120 300 112 340 120Z" 
            fill="url(#logoSkyDarkGradient)"
          />

          {/* Lower Tail Sweep */}
          <path 
            d="M198 221C228 200 255 185 275 162C250 178 226 195 198 221Z" 
            fill="url(#logoSkyGradient)"
          />
        </g>

        {/* ========================================================
            INNER NAVIGATION CIRCLE / STEERING WHEEL APERTURE
            ======================================================== */}
        {/* Transparent Outer Boundary Circle */}
        <circle cx="318" cy="155" r="38" stroke="white" strokeWidth="3" fill="#0f172a" fillOpacity="0.4" />
        {/* Subtle cyan glow inside circle */}
        <circle cx="318" cy="155" r="35" stroke="url(#logoSkyGradient)" strokeWidth="1.5" />

        {/* ========================================================
            FOUNTAIN PEN NIB / COMPASS NEEDLE EMBLEM
            ======================================================== */}
        <g transform="translate(30,-12)">
          {/* Pen Nib Body Back */}
          <path 
            d="M260 200 L272 178 L304 178 L316 200 Z" 
            fill="url(#penNibGradient)" 
            stroke="url(#logoSkyGradient)"
            strokeWidth="1.5"
          />
          {/* Pen Nib Blade Front */}
          <path 
            d="M272 178 L288 135 L304 178 Z" 
            fill="url(#penNibGradient)" 
            stroke="url(#logoSkyDarkGradient)"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          {/* Compass Split Nib slit */}
          <line x1="288" y1="135" x2="288" y2="178" stroke="#3b82f6" strokeWidth="2.5" />
          {/* Inner breather hole / compass pivot */}
          <circle cx="288" cy="168" r="4.5" fill="#3b82f6" stroke="white" strokeWidth="1.5" />
          
          {/* Compass Rose Stars / Rays (Navigational marks) */}
          {/* North Direction Indicator Pin Top */}
          <polygon points="288,118 292,125 284,125" fill="#3b82f6" />
          {/* Star Rays coming out of Center Wheel */}
          <line x1="255" y1="168" x2="265" y2="168" stroke="white" strokeWidth="2" strokeLinecap="round" />
          <line x1="311" y1="168" x2="321" y2="168" stroke="white" strokeWidth="2" strokeLinecap="round" />
          <line x1="288" y1="190" x2="288" y2="200" stroke="white" strokeWidth="2" strokeLinecap="round" />
          <line x1="264" y1="145" x2="272" y2="153" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="312" y1="145" x2="304" y2="153" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
        </g>
      </svg>
 
      {/* Brand Text Block conforming perfectly to request */}
      {showText && (
        <div className="text-center select-none" id="content-pilot-brand-titles">
          <h2 className={`${textSizes[textSize].title} ${textColor} m-0 tracking-[0.16em]`}>
            CONTENT PILOT
          </h2>
          <p className={`${textSizes[textSize].tagline} text-blue-500 mt-1 uppercase font-semibold m-0 tracking-[0.24em]`}>
            NAVIGATING CREATIVITY
          </p>
        </div>
      )}
    </div>
  );
}
