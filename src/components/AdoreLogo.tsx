import React from 'react';

interface AdoreLogoProps {
  className?: string;
  showTagline?: boolean;
  compact?: boolean;
}

export const AdoreLogo: React.FC<AdoreLogoProps> = ({
  className = '',
  showTagline = true,
  compact = false,
}) => {
  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      {/* Geometric Play / Triangle-A Icon */}
      <svg
        viewBox="0 0 64 64"
        className={compact ? 'w-9 h-9 shrink-0' : 'w-11 h-11 shrink-0'}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Top-left white futuristic wing */}
        <path
          d="M8 10L54 30L37 37L19 29V42L8 47V10Z"
          fill="#FFFFFF"
        />
        {/* Inner red accent cut */}
        <path
          d="M37 37L54 30C58 31.8 58 36.2 54 38L41 44L37 37Z"
          fill="#E6192E"
        />
        {/* Bottom red dynamic slash */}
        <path
          d="M8 53L35 41L40 48L11 60C8.8 60.9 8 58.6 8 53Z"
          fill="#E6192E"
        />
      </svg>

      {/* Vertical Divider */}
      <div className="h-9 w-[1.5px] bg-white/80 rounded-full hidden sm:block" />

      {/* Wordmark */}
      <div className="flex flex-col leading-none">
        <div className="flex items-baseline tracking-[0.14em] font-display font-bold text-xl sm:text-2xl">
          <span className="text-white">ADORE</span>
          <span className="text-[#E6192E]">IT</span>
        </div>
        {showTagline && (
          <span className="text-[9px] sm:text-[10px] tracking-[0.26em] text-slate-300 font-medium mt-1 uppercase">
            Inovação em Tecnologia
          </span>
        )}
      </div>
    </div>
  );
};
