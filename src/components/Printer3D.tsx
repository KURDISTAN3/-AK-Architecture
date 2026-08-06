import React from 'react';

interface Printer3DProps {
  className?: string;
}

export const Printer3D: React.FC<Printer3DProps> = ({ className = 'w-5 h-5' }) => {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {/* Outer Chassis Frame */}
      <path d="M3 21h18" />
      <path d="M5 21V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16" />
      
      {/* Top Crossbar Gantry */}
      <path d="M5 8h14" />
      
      {/* Extruder Print Head & Nozzle */}
      <path d="M10 6h4v3h-4z" fill="currentColor" fillOpacity="0.25" />
      <path d="M12 9v3" />
      
      {/* Build Plate Bed */}
      <path d="M6 18h12" strokeWidth="2" />
      
      {/* 3D Printed Isometric Cube Model */}
      <path d="M12 12l3 1.5v3L12 18l-3-1.5v-3z" fill="currentColor" fillOpacity="0.15" />
      <path d="M12 12v3" />
      <path d="M15 13.5l-3 1.5-3-1.5" />
    </svg>
  );
};
