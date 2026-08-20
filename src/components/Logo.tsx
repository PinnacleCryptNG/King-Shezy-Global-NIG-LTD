import React from 'react';
import { logoAsset } from '../data/companyData';

export type LogoVariant = 'full' | 'white' | 'black' | 'emblem' | 'horizontal' | 'stacked' | 'image';

interface LogoProps {
  variant?: LogoVariant;
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showSubtitle?: boolean;
  useVector?: boolean;
}

export const LogoEmblem: React.FC<{
  size?: number;
  variant?: 'color' | 'white' | 'black' | 'master';
  className?: string;
  useVector?: boolean;
}> = ({ size = 44, variant = 'master', className = '', useVector = false }) => {
  // If not explicitly asking for vector outline, render the master image brand mark!
  if (!useVector && (variant === 'master' || variant === 'color')) {
    return (
      <div
        className={`relative shrink-0 rounded-2xl overflow-hidden shadow-sm border border-[#D4AF37]/50 bg-[#0B2545] p-0.5 group-hover:border-[#D4AF37] group-hover:scale-105 transition-all duration-300 ${className}`}
        style={{ width: size, height: size }}
        aria-label="King Shezy Master Brand Mark"
      >
        <img
          src={logoAsset}
          alt="King Shezy Official Mark"
          className="w-full h-full object-cover rounded-[14px]"
          referrerPolicy="no-referrer"
          loading="eager"
        />
        {/* Subtle overlay sheen */}
        <div className="absolute inset-0 bg-gradient-to-tr from-amber-500/10 via-transparent to-white/10 pointer-events-none rounded-[14px]"></div>
      </div>
    );
  }

  // Deep Royal Blue: #0B2545, Gold: #D4AF37, Red accent: #B91C1C
  const primaryColor = variant === 'white' ? '#FFFFFF' : variant === 'black' ? '#111827' : '#0B2545';
  const goldColor = variant === 'white' ? '#FDE047' : variant === 'black' ? '#374151' : '#D4AF37';
  const accentRed = variant === 'white' ? '#FECACA' : variant === 'black' ? '#4B5563' : '#B91C1C';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 transition-transform duration-300 ${className}`}
      aria-label="King Shezy Global Emblem"
    >
      <defs>
        <linearGradient id={`goldGrad-${variant}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={variant === 'white' ? '#FFFBEB' : '#F59E0B'} />
          <stop offset="50%" stopColor={goldColor} />
          <stop offset="100%" stopColor={variant === 'white' ? '#FDE047' : '#B45309'} />
        </linearGradient>
        <linearGradient id={`blueGrad-${variant}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={variant === 'white' ? '#FFFFFF' : '#1E3A8A'} />
          <stop offset="100%" stopColor={primaryColor} />
        </linearGradient>
      </defs>

      {/* Outer Hexagonal Shield Foundation */}
      <polygon
        points="50,4 88,24 88,68 50,96 12,68 12,24"
        fill={variant === 'white' ? 'rgba(255,255,255,0.08)' : '#0B2545'}
        stroke={goldColor}
        strokeWidth="3.5"
        strokeLinejoin="round"
      />

      {/* Center Pinnacle Pillar (Leadership / Growth) */}
      <path
        d="M50,14 L62,34 L54,34 L54,64 L46,64 L46,34 L38,34 Z"
        fill={`url(#goldGrad-${variant})`}
      />

      {/* Left Wing (Agro & FMCG Food Pillars) */}
      <path
        d="M26,38 L38,44 L38,70 L26,62 Z"
        fill={variant === 'white' ? '#FFFFFF' : '#1E3A8A'}
        stroke={goldColor}
        strokeWidth="1.5"
      />

      {/* Right Wing (Entertainment & Care Services Pillars) */}
      <path
        d="M74,38 L62,44 L62,70 L74,62 Z"
        fill={variant === 'white' ? '#FFFFFF' : '#1E3A8A'}
        stroke={goldColor}
        strokeWidth="1.5"
      />

      {/* Central Diamond Accent (Core Precision / Enterprise Trust) */}
      <polygon
        points="50,68 58,76 50,84 42,76"
        fill={accentRed}
        stroke={goldColor}
        strokeWidth="1"
      />

      {/* Top Apex Crown Tip */}
      <circle cx="50" cy="12" r="3" fill={goldColor} />
      <circle cx="34" cy="22" r="2.2" fill={goldColor} />
      <circle cx="66" cy="22" r="2.2" fill={goldColor} />
    </svg>
  );
};

export const Logo: React.FC<LogoProps> = ({
  variant = 'full',
  className = '',
  size = 'md',
  showSubtitle = true,
  useVector = false,
}) => {
  const isWhite = variant === 'white';
  const isBlack = variant === 'black';

  const emblemSizes = {
    sm: 36,
    md: 46,
    lg: 58,
    xl: 74,
  };

  const textClasses = {
    sm: 'text-lg',
    md: 'text-xl md:text-2xl',
    lg: 'text-2xl md:text-3xl',
    xl: 'text-3xl md:text-4xl',
  };

  const subtitleClasses = {
    sm: 'text-[9px] tracking-[0.2em]',
    md: 'text-[10px] md:text-[11px] tracking-[0.22em]',
    lg: 'text-xs md:text-sm tracking-[0.25em]',
    xl: 'text-sm md:text-base tracking-[0.28em]',
  };

  if (variant === 'emblem') {
    return <LogoEmblem size={emblemSizes[size]} variant="master" useVector={useVector} className={className} />;
  }

  const textColor = isWhite ? 'text-white' : isBlack ? 'text-slate-900' : 'text-[#0B2545]';
  const subtitleColor = isWhite ? 'text-amber-300' : isBlack ? 'text-slate-600' : 'text-[#B45309]';

  return (
    <div
      id="brand-logo"
      className={`inline-flex items-center gap-3 select-none group ${className}`}
    >
      <LogoEmblem
        size={emblemSizes[size]}
        variant={isWhite ? 'white' : isBlack ? 'black' : 'master'}
        useVector={useVector}
        className="group-hover:scale-105 transition-transform duration-300 shadow-md"
      />
      <div className="flex flex-col">
        <span
          className={`font-heading font-extrabold leading-none uppercase ${textClasses[size]} ${textColor} tracking-tight`}
        >
          KING SHEZY
        </span>
        {showSubtitle && (
          <span
            className={`font-sans font-bold uppercase mt-1 ${subtitleClasses[size]} ${subtitleColor}`}
          >
            GLOBAL NIG LTD
          </span>
        )}
      </div>
    </div>
  );
};

