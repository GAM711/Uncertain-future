
import React from 'react';
import { CrystalBallIcon } from './Icons';

const SplashScreen: React.FC = () => {
  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-[#0b0710] to-[#26002b] z-50">
      <CrystalBallIcon className="w-48 h-48 animate-gold-glow mb-4" />
      <h1 
        className="text-4xl md:text-5xl font-['Playfair_Display'] animate-fade-in-out"
        style={{
          color: 'transparent',
          background: 'linear-gradient(145deg, #ffd700, #f0e68c, #ffd700)',
          WebkitBackgroundClip: 'text',
          backgroundClip: 'text',
        }}
      >
        The Mysterious Future
      </h1>
    </div>
  );
};

export default SplashScreen;
