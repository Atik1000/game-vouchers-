import React from "react";

type IconProps = { className?: string; size?: number };

/* ============================================================
   PLATFORM ICONS — matched to the source screenshots
   ============================================================ */

/** PlayStation — official stylized "PS" mark */
export const PlayStationIcon = ({ className, size = 28 }: IconProps) => (
  <svg
    viewBox="0 0 256 256"
    width={size}
    height={size}
    className={className}
    fill="currentColor"
    aria-hidden
  >
    <path d="M99.4 6.6c30.5 5.7 75.2 16.3 96.7 27.1 59.6 24.4 79.7 57.4 79.7 102.4 0 44-26.9 60.9-62.8 60.9-25.1 0-43.2-7.2-64.5-17.9V256l-61-19.4V6.6h12zm12.7 70.2v108c8.4 4.4 21.5 5.4 30.5 1.8 16.2-3.6 19.8-19.4 19.8-41.2 0-25.1-9-43.2-25.1-55.6-5.4-4.5-14.4-9-25.2-13zM55.2 271.6c89.4-3.6 162.8-7.2 162.8-7.2v-21.4l-89.4-30.5c-9-3-9-9 0-10.8l64.5-10.8v-25l-105.5 20.8c-22.4 7.2-37.6 18.1-32.4 30.5z" transform="scale(0.93) translate(10,0)"/>
  </svg>
);

/** Xbox — circular X mark */
export const XboxIcon = ({ className, size = 28 }: IconProps) => (
  <svg
    viewBox="0 0 256 256"
    width={size}
    height={size}
    className={className}
    fill="currentColor"
    aria-hidden
  >
    <circle cx="128" cy="128" r="120" fill="none" stroke="currentColor" strokeWidth="14"/>
    <path d="M68 56c14-10 30-16 48-18l-4 6c-12 18-22 38-30 60-10 26-16 56-12 84 2 14 8 28 18 38-22-10-38-30-46-54-6-18-6-38-2-58 4-18 14-36 28-58zM128 56c10 0 20 2 30 4 8 14 14 30 18 46 4 16 4 32 0 48-10-12-22-22-34-30-12 8-24 18-34 30-4-16-4-32 0-48 4-16 10-32 18-46l2-4zM188 56c14 22 24 40 28 58 4 20 4 40-2 58-8 24-24 44-46 54 10-10 16-24 18-38 4-28-2-58-12-84-8-22-18-42-30-60l-4-6c18 2 34 8 48 18z"/>
  </svg>
);

/** Steam — circular gear/orbit mark */
export const SteamIcon = ({ className, size = 28 }: IconProps) => (
  <svg
    viewBox="0 0 256 256"
    width={size}
    height={size}
    className={className}
    fill="currentColor"
    aria-hidden
  >
    <circle cx="128" cy="128" r="120" fill="none" stroke="currentColor" strokeWidth="12"/>
    <circle cx="170" cy="106" r="32" fill="none" stroke="currentColor" strokeWidth="10"/>
    <circle cx="170" cy="106" r="14" fill="currentColor"/>
    <circle cx="92" cy="170" r="22" fill="none" stroke="currentColor" strokeWidth="9"/>
    <line x1="92" y1="170" x2="170" y2="106" stroke="currentColor" strokeWidth="6"/>
  </svg>
);

/** Google Play — four-color triangle */
export const GooglePlayIcon = ({ className, size = 28 }: IconProps) => (
  <svg
    viewBox="0 0 256 256"
    width={size}
    height={size}
    className={className}
    aria-hidden
  >
    <defs>
      <linearGradient id="gpA" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#00C3FF" />
        <stop offset="100%" stopColor="#5BCBF5" />
      </linearGradient>
      <linearGradient id="gpB" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FFD400" />
        <stop offset="100%" stopColor="#FFA000" />
      </linearGradient>
      <linearGradient id="gpC" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FF3D00" />
        <stop offset="100%" stopColor="#E53935" />
      </linearGradient>
      <linearGradient id="gpD" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#00E676" />
        <stop offset="100%" stopColor="#00C853" />
      </linearGradient>
    </defs>
    <path fill="url(#gpD)" d="M38 18c-3 3-5 8-5 13v194c0 5 2 9 4 12l112-110L38 18z"/>
    <path fill="url(#gpB)" d="M196 96l-46-26-37 37 37 37 46-26c14-8 14-22 0-22z"/>
    <path fill="url(#gpC)" d="M39 237c4 4 11 4 19 0l138-77-46-26-111 103z"/>
    <path fill="url(#gpA)" d="M39 18c-4 4-6 9-6 13l116 108-37-37L39 18z"/>
  </svg>
);

/** Roblox — square block mark */
export const RobloxIcon = ({ className, size = 28 }: IconProps) => (
  <svg
    viewBox="0 0 256 256"
    width={size}
    height={size}
    className={className}
    fill="currentColor"
    aria-hidden
  >
    <path d="M52 24l180 48-48 180-180-48L52 24zm70 100l-4 30 30 4 4-30-30-4z"/>
  </svg>
);

/** PUBG Mobile UC — helmet silhouette with UC mark */
export const PUBGIcon = ({ className, size = 28 }: IconProps) => (
  <svg
    viewBox="0 0 256 256"
    width={size}
    height={size}
    className={className}
    aria-hidden
  >
    <defs>
      <linearGradient id="pubgG" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FFD24A" />
        <stop offset="100%" stopColor="#E89A00" />
      </linearGradient>
    </defs>
    <rect x="20" y="20" width="216" height="216" rx="40" fill="url(#pubgG)"/>
    <text x="128" y="170" textAnchor="middle" fontSize="110" fontWeight="900" fill="#3a2a04" fontFamily="Outfit, sans-serif">UC</text>
  </svg>
);

/** Free Fire — flame mark */
export const FreeFireIcon = ({ className, size = 28 }: IconProps) => (
  <svg
    viewBox="0 0 256 256"
    width={size}
    height={size}
    className={className}
    aria-hidden
  >
    <defs>
      <linearGradient id="ffG" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FFB300" />
        <stop offset="50%" stopColor="#FF6F00" />
        <stop offset="100%" stopColor="#E53935" />
      </linearGradient>
    </defs>
    <path fill="url(#ffG)" d="M128 16c12 38-28 60-28 110 0 18 8 32 20 42-6-22 6-40 18-46-2 26 12 38 12 64 0 22-16 38-38 38s-38-16-38-38c0-44 32-50 26-90 44 12 64 44 64 90 0 36-28 64-64 64s-64-28-64-64C36 130 128 124 128 16z"/>
  </svg>
);

/** Diamond — Free Fire diamonds */
export const DiamondIcon = ({ className, size = 28 }: IconProps) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    className={className}
    aria-hidden
  >
    <defs>
      <linearGradient id="diaG" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#A78BFA"/>
        <stop offset="100%" stopColor="#5B21B6"/>
      </linearGradient>
    </defs>
    <path fill="url(#diaG)" d="M6 3h12l4 6-10 12L2 9l4-6zm1.5 5h9l-1.5-2.5h-6L7.5 8zm.5 1L12 17l4-8H8z"/>
  </svg>
);

/** Generic gamepad logo icon */
export const ControllerIcon = ({ className, size = 28 }: IconProps) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    className={className}
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
  >
    <rect x="2" y="7" width="20" height="11" rx="5.5" />
    <path d="M7 11v3M5.5 12.5h3M14 12h.01M17 14h.01M16 11h.01M18 13h.01" />
  </svg>
);

/* ============================================================
   COUNTRY FLAGS — simplified accurate flags
   ============================================================ */

export const KenyaFlag = ({ className }: IconProps) => (
  <svg viewBox="0 0 32 22" className={className} width={32} height={22} aria-hidden>
    <rect width="32" height="22" rx="3" fill="#000"/>
    <rect y="6"  width="32" height="3" fill="#fff"/>
    <rect y="9"  width="32" height="4" fill="#BB0000"/>
    <rect y="13" width="32" height="3" fill="#fff"/>
    <rect y="16" width="32" height="6" fill="#006600"/>
    <ellipse cx="16" cy="11" rx="3" ry="5.5" fill="#fff"/>
    <ellipse cx="16" cy="11" rx="2" ry="4.5" fill="#BB0000"/>
    <path d="M14.5 7l-2-2M17.5 7l2-2M14.5 15l-2 2M17.5 15l2 2" stroke="#fff" strokeWidth="0.8"/>
  </svg>
);

export const TanzaniaFlag = ({ className }: IconProps) => (
  <svg viewBox="0 0 32 22" className={className} width={32} height={22} aria-hidden>
    <rect width="32" height="22" rx="3" fill="#1EB53A"/>
    <polygon points="0,22 32,0 32,22" fill="#00A3DD"/>
    <polygon points="0,22 32,0 32,5 5,22" fill="#000"/>
    <polygon points="0,22 28,0 32,0 0,22 0,17" fill="#FCD116"/>
  </svg>
);

export const SouthAfricaFlag = ({ className }: IconProps) => (
  <svg viewBox="0 0 32 22" className={className} width={32} height={22} aria-hidden>
    <rect width="32" height="22" rx="3" fill="#fff"/>
    <rect y="0"   width="32" height="7" fill="#007A4D"/>
    <rect y="15"  width="32" height="7" fill="#001489"/>
    <polygon points="0,0 14,11 0,22" fill="#000"/>
    <polygon points="0,3 10,11 0,19" fill="#FFB81C"/>
    <polygon points="0,5 8,11 0,17"  fill="#007A4D"/>
    <rect y="9.5" width="32" height="3" fill="#DE3831"/>
  </svg>
);

/* ============================================================
   LOGO
   ============================================================ */

export const Logo = ({ className }: { className?: string }) => (
  <div className={`flex items-center gap-2 ${className ?? ""}`}>
    <div className="relative">
      <div className="absolute inset-0 bg-gradient-to-br from-neon-blue to-neon-purple blur-md opacity-60" />
      <div className="relative w-9 h-9 rounded-lg bg-gradient-to-br from-neon-blue to-neon-purple flex items-center justify-center shadow-glow">
        <ControllerIcon size={20} className="text-white" />
      </div>
    </div>
    <span className="font-display font-bold text-xl tracking-tight">
      GameVoucher <span className="gradient-text">Hub</span>
    </span>
  </div>
);
