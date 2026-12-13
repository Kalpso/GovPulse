import React from 'react';

interface GovPulseLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  showTagline?: boolean;
}

export const GovPulseLogo: React.FC<GovPulseLogoProps> = ({
  className = '',
  size = 'md',
  showTagline = false,
}) => {
  const iconSizes = {
    sm: 'w-7 h-7',
    md: 'w-9 h-9',
    lg: 'w-12 h-12',
  };

  const textSizes = {
    sm: 'text-base',
    md: 'text-xl',
    lg: 'text-2xl',
  };

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* GovPulse Emblem: Location Pin + Infrastructure Network Nodes + Pulse Signal Wave */}
      <div
        className={`${iconSizes[size]} relative flex items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 via-blue-600 to-indigo-700 p-0.5 shadow-lg shadow-cyan-500/20`}
      >
        <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center overflow-hidden relative">
          <svg
            viewBox="0 0 48 48"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full p-1.5"
          >
            {/* Background Network Mesh Lines */}
            <path
              d="M12 24L24 10L36 24L24 38L12 24Z"
              stroke="#0ea5e9"
              strokeWidth="1.2"
              strokeOpacity="0.4"
              strokeDasharray="2 2"
            />
            <line x1="24" y1="10" x2="24" y2="38" stroke="#0ea5e9" strokeWidth="1" strokeOpacity="0.3" />
            <line x1="12" y1="24" x2="36" y2="24" stroke="#0ea5e9" strokeWidth="1" strokeOpacity="0.3" />

            {/* Infrastructure Pin Outline */}
            <path
              d="M24 7C16.82 7 11 12.82 11 20C11 28.5 24 41 24 41C24 41 37 28.5 37 20C37 12.82 31.18 7 24 7Z"
              stroke="url(#emblemGrad)"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Pulse Signal Wave Crossing Center */}
            <path
              d="M15 22H19L21.5 16L24.5 28L27 19L29 22H33"
              stroke="#38bdf8"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Connected Node Dots */}
            <circle cx="24" cy="10" r="2" fill="#38bdf8" />
            <circle cx="12" cy="24" r="1.8" fill="#06b6d4" />
            <circle cx="36" cy="24" r="1.8" fill="#06b6d4" />
            <circle cx="24" cy="41" r="1.8" fill="#818cf8" />

            {/* Gradient definition */}
            <defs>
              <linearGradient id="emblemGrad" x1="11" y1="7" x2="37" y2="41" gradientUnits="userSpaceOnUse">
                <stop stopColor="#38bdf8" />
                <stop offset="0.5" stopColor="#2563eb" />
                <stop offset="1" stopColor="#a855f7" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>

      {/* Brand Typography */}
      <div className="flex flex-col">
        <div className="flex items-center gap-1.5 leading-none">
          <span className={`${textSizes[size]} font-extrabold tracking-tight text-white font-sans`}>
            GOV<span className="text-cyan-400">PULSE</span>
          </span>
          <span className="text-[10px] font-bold tracking-widest text-emerald-400 bg-emerald-950/60 border border-emerald-800/60 rounded px-1.5 py-0.5">
            KENYA
          </span>
        </div>
        {showTagline && (
          <span className="text-[11px] text-slate-400 tracking-wider uppercase font-medium mt-0.5">
            Intelligence. Accountability. Delivery.
          </span>
        )}
      </div>
    </div>
  );
};
