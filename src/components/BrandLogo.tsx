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
  variant = 'white',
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
    gold: 'text-white',
    white: 'text-white',
    dark: 'text-neutral-950',
    monochrome: 'text-neutral-200',
  }[variant];

  return (
    <div className={`inline-flex flex-col items-center justify-center ${className}`}>
      <svg
        viewBox="0 0 500 500"
        className={`${dimensions} ${colorClasses} fill-current transition-colors duration-300`}
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Outer Square Border with Bottom Cutout */}
        <g stroke="currentColor" strokeWidth="9" strokeLinecap="square" fill="none">
          {/* Top Edge */}
          <line x1="18" y1="18" x2="482" y2="18" />
          {/* Left Edge */}
          <line x1="18" y1="18" x2="18" y2="482" />
          {/* Right Edge */}
          <line x1="482" y1="18" x2="482" y2="482" />
          {/* Bottom Left Stub */}
          <line x1="18" y1="482" x2="48" y2="482" />
          {/* Bottom Right Stub */}
          <line x1="452" y1="482" x2="482" y2="482" />
        </g>

        {/* Monogram AK Main Vector Paths */}
        <g fill="currentColor">
          {/* --- A: THIN LEFT LEG WITH BASE SERIF --- */}
          {/* Bottom Serif curve for left leg */}
          <path d="M 68 395 C 80 395 90 392 98 376 L 148 272 L 232 272 L 232 278 L 153 278 L 105 382 C 98 397 88 400 70 400 Z" />
          
          {/* --- A: HORIZONTAL CROSSBAR --- */}
          <path d="M 115 272 L 235 272 L 235 278 L 115 278 Z" />

          {/* --- A: MAIN THICK SOLID DIAGONAL SLAB (Top Apex down to Bottom-Right) --- */}
          <path d="M 205 110 L 230 110 L 318 382 C 324 397 334 400 352 400 L 352 404 L 268 404 L 268 400 C 284 400 292 396 286 380 L 265 315 L 205 110 Z" />

          {/* --- K: TOP THIN ARM WITH TOP-RIGHT SERIF --- */}
          {/* Main thin diagonal going up-right */}
          <path d="M 328 122 C 342 118 360 116 388 116 L 388 120 C 370 120 360 122 350 132 L 298 210 L 292 205 L 342 128 C 348 122 355 120 370 120 L 328 122 Z" />
          {/* Sharp top-right serif curve */}
          <path d="M 360 116 C 372 116 382 114 395 108 L 398 112 C 385 116 375 116 360 116 Z" />

          {/* --- K: LOWER THICK SOLID DIAGONAL LEG WITH FOOT SERIF --- */}
          <path d="M 298 200 L 382 380 C 388 395 398 400 416 400 L 416 404 L 332 404 L 332 400 C 348 400 356 396 350 380 L 278 226 Z" />
        </g>

        {/* Bottom Text: ARCHITECTURE KURDISTAN */}
        {showText && (
          <text
            x="250"
            y="488"
            textAnchor="middle"
            fill="currentColor"
            fontSize="20"
            fontWeight="700"
            letterSpacing="2.8"
            fontFamily="'Plus Jakarta Sans', 'Playfair Display', sans-serif"
          >
            {subtitle}
          </text>
        )}
      </svg>
    </div>
  );
};

