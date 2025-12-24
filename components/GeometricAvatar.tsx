import React, { useEffect, useState } from 'react';
import { COLORS } from '../constants';

const GeometricAvatar: React.FC = () => {
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Normalize mouse position from -1 to 1
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = (e.clientY / window.innerHeight) * 2 - 1;
      setOffset({ x, y });
    };

    //window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="relative w-56 h-56 mx-auto mb-12 select-none perspective-1000" role="img" aria-label="Abstract geometric self-portrait">
      {/* Background Circle Element - Moves opposite */}
      <div 
        className="absolute top-0 right-4 w-32 h-32 rounded-full opacity-20 transition-transform duration-100 ease-out"
        style={{ 
          backgroundColor: COLORS.white,
          transform: `translate(${offset.x * -10}px, ${offset.y * -10}px)`
        }}
      />

      {/* The Head: A large semi-circle (arch) - Moves slightly */}
      <div 
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-40 h-48 rounded-t-full shadow-xl transition-transform duration-100 ease-out"
        style={{ 
          backgroundColor: COLORS.sidebarDark,
          transform: `translate(calc(-50% + ${offset.x * 5}px), ${offset.y * 5}px)`
        }}
      >
        {/* Face Mask / Highlight */}
        <div 
           className="absolute top-0 right-0 w-1/2 h-full rounded-tr-full bg-black/10"
        />
      </div>

      {/* The Eye: Pop of color - Moves more for depth */}
      <div 
        className="absolute top-20 left-16 w-12 h-12 rounded-full border-4 border-[#FDFBF7] transition-transform duration-100 ease-out"
        style={{ 
          backgroundColor: COLORS.accent,
          transform: `translate(${offset.x * 12}px, ${offset.y * 12}px)`
        }}
      />
      
      {/* Abstract Shape: Cheek/Decoration - Moves a lot */}
      <div 
        className="absolute bottom-12 right-12 w-8 h-8 rounded-full mix-blend-overlay opacity-80 transition-transform duration-100 ease-out"
        style={{ 
          backgroundColor: COLORS.white,
          transform: `translate(${offset.x * 15}px, ${offset.y * 15}px)`
        }}
      />

      {/* Structural Line: Geometry - Stationary anchor */}
      <div 
        className="absolute top-8 right-10 w-2 h-32 rotate-12 opacity-40"
        style={{ backgroundColor: COLORS.accent }}
      />
      
      {/* Neck/Shoulder hint */}
      <div 
        className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-48 h-6 rounded-full"
        style={{ backgroundColor: COLORS.textPrimary }}
      />
    </div>
  );
};

export default GeometricAvatar;