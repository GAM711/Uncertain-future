
import React from 'react';

export const CrystalBallIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="grad1" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
        <stop offset="0%" style={{ stopColor: 'rgba(255,223,186,0.8)', stopOpacity: 1 }} />
        <stop offset="100%" style={{ stopColor: 'rgba(101,0,128,0.5)', stopOpacity: 1 }} />
      </radialGradient>
      <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="3.5" result="coloredBlur" />
        <feMerge>
          <feMergeNode in="coloredBlur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>
    <g filter="url(#glow)">
      <circle cx="50" cy="50" r="35" fill="url(#grad1)" />
      <path d="M40 85 Q50 80 60 85 L65 95 Q50 100 35 95 Z" fill="#200024" />
      <circle cx="50" cy="50" r="35" fill="transparent" stroke="rgba(255, 215, 0, 0.5)" strokeWidth="1" />
      {/* Stars */}
      <circle cx="45" cy="45" r="1.5" fill="rgba(255,255,255,0.9)" />
      <circle cx="55" cy="58" r="1" fill="rgba(255,255,255,0.8)" />
      <circle cx="62" cy="42" r="1.2" fill="rgba(255,255,255,0.9)" />
    </g>
  </svg>
);

export const SpeakerOnIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
    </svg>
);

export const SpeakerOffIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 14l-4-4m0 4l4-4" />
    </svg>
);
