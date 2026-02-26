import React from 'react';

export const Logo: React.FC<{ className?: string; light?: boolean }> = ({ className = "h-12", light = false }) => {
  const color = light ? "white" : "#FF2D37";
  
  return (
    <div className={`flex items-center gap-4 ${className}`}>
      <svg viewBox="0 0 140 120" className="h-full w-auto shrink-0" fill={color}>
        {/* Brandenburg Gate Icon - Precise matching to image */}
        <g transform="translate(10, 10)">
          {/* Quadriga */}
          <path d="M60 5 L65 15 L55 15 Z" />
          <circle cx="50" cy="20" r="3" />
          <circle cx="70" cy="20" r="3" />
          <rect x="58" y="15" width="4" height="10" />
          
          {/* Gate Top */}
          <rect x="30" y="28" width="60" height="8" rx="1" />
          
          {/* Columns */}
          <rect x="35" y="38" width="5" height="35" />
          <rect x="45" y="38" width="5" height="35" />
          <rect x="55" y="38" width="10" height="35" />
          <rect x="70" y="38" width="5" height="35" />
          <rect x="80" y="38" width="5" height="35" />
          
          {/* Bottom Waves/Book */}
          <path d="M30 80 Q60 100 90 80 L90 88 Q60 108 30 88 Z" />
          <path d="M30 95 Q60 115 90 95 L90 103 Q60 123 30 103 Z" />
        </g>
      </svg>
      <div className="flex flex-col justify-center">
        <span 
          className={`text-4xl font-serif font-black leading-none tracking-tighter ${light ? 'text-white' : 'text-brand-red'}`}
        >
          Global
        </span>
        <span 
          className={`text-[11px] font-bold tracking-[0.3em] uppercase mt-1 leading-none ${light ? 'text-white' : 'text-brand-red'}`}
        >
          Weg Zur Welt
        </span>
      </div>
    </div>
  );
};
