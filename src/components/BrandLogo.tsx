import React from 'react';

interface BrandLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'hero';
  variant?: 'gold' | 'white' | 'dark' | 'monochrome';
  showText?: boolean;
  subtitle?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  className = '',
  size = 'md',
  variant = 'gold',
  showText = true,
  subtitle = 'ARCHITECTURE KURDISTAN',
}) => {
  // Dimensions based on size
  const dimensions = {
    sm: 'w-8 h-8',
    md: 'w-11 h-11',
    lg: 'w-16 h-16',
    xl: 'w-24 h-24',
    hero: 'w-40 h-40 sm:w-56 sm:h-56',
  }[size];

  const colorClasses = {
    gold: 'text-[#C5A059]',
    white: 'text-white',
    dark: 'text-neutral-950',
    monochrome: 'text-neutral-200',
  }[variant];

  return (
    <div className={`inline-flex flex-col items-center justify-center ${className}`}>
      <svg
        viewBox="0 0 600 600"
        className={`${dimensions} ${colorClasses} fill-current transition-colors duration-300`}
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Outer Frame with Bottom Cutout */}
        <g stroke="currentColor" strokeWidth="12" strokeLinecap="square" fill="none">
          {/* Top Line */}
          <line x1="30" y1="30" x2="570" y2="30" />
          {/* Left Line */}
          <line x1="30" y1="30" x2="30" y2="570" />
          {/* Right Line */}
          <line x1="570" y1="30" x2="570" y2="570" />
          {/* Bottom Left Stub */}
          <line x1="30" y1="570" x2="55" y2="570" />
          {/* Bottom Right Stub */}
          <line x1="545" y1="570" x2="570" y2="570" />
        </g>

        {/* Monogram AK Solid Shapes */}
        <g fill="currentColor">
          {/* --- LETTER A LEFT LEG & CROSSBAR --- */}
          {/* Left Foot Serif & Upward Line of A */}
          <path d="M 140 450 C 158 450 166 442 172 422 L 208 322 L 275 322 L 275 330 L 216 330 L 180 430 C 176 440 172 444 160 444 L 140 444 Z" />
          {/* Crossbar connecting to A stem */}
          <path d="M 180 322 L 275 322 L 275 330 L 180 330 Z" />

          {/* --- LETTER A MAIN THICK DIAGONAL STEM --- */}
          {/* Top Apex down to Bottom Right Foot */}
          <path d="M 235 110 L 265 110 L 345 430 C 352 442 358 444 372 444 L 372 450 L 290 450 L 290 444 C 305 444 312 440 306 422 L 280 320 L 235 110 Z" />
          
          {/* --- LETTER K UPPER ARM (THIN WITH SERIF TOP) --- */}
          {/* Thin diagonal extending up-right */}
          <path d="M 338 120 L 440 120 L 440 126 C 426 126 420 130 412 142 L 320 280 L 310 270 L 398 138 C 404 128 408 126 422 126 L 338 126 Z" />
          {/* Top Right Serif of K */}
          <path d="M 412 120 C 420 120 428 116 442 110 L 445 116 C 435 120 425 120 412 120 Z" />

          {/* --- LETTER K LOWER LEG (THICK DIAGONAL WITH FOOT) --- */}
          <path d="M 330 260 L 412 422 C 418 438 426 444 445 444 L 445 450 L 360 450 L 360 444 C 375 444 380 440 374 425 L 305 285 Z" />
        </g>

        {/* Bottom Subtitle Text */}
        {showText && (
          <text
            x="300"
            y="578"
            textAnchor="middle"
            fill="currentColor"
            fontSize="21"
            fontWeight="900"
            letterSpacing="5"
            fontFamily="'Plus Jakarta Sans', 'Vazirmatn', sans-serif"
          >
            {subtitle}
          </text>
        )}
      </svg>
    </div>
  );
};

