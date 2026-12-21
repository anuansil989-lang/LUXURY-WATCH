import React from 'react';

export function LuxuryWatchEmblem({ size = 34 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle cx="24" cy="24" r="21" stroke="#C6A15B" strokeWidth="1" strokeOpacity="0.85" />
      <circle cx="24" cy="24" r="16.5" stroke="#E8D9B5" strokeWidth="0.6" strokeOpacity="0.45" />
      {/* Crown Cardinal Ticks */}
      <line x1="24" y1="3" x2="24" y2="8.5" stroke="#C6A15B" strokeWidth="1.2" />
      <line x1="24" y1="39.5" x2="24" y2="45" stroke="#C6A15B" strokeWidth="1.2" />
      <line x1="3" y1="24" x2="8.5" y2="24" stroke="#C6A15B" strokeWidth="1.2" />
      <line x1="39.5" y1="24" x2="45" y2="24" stroke="#C6A15B" strokeWidth="1.2" />
      {/* Architectural LW Hands / Monogram */}
      <path
        d="M24 24L17 14.5M24 24L33 17"
        stroke="#E8D9B5"
        strokeWidth="1.4"
        strokeLinecap="square"
      />
      <circle cx="24" cy="24" r="2.2" fill="#C6A15B" />
      <polygon points="24,10.2 25.4,12.5 24,14.8 22.6,12.5" fill="#C6A15B" />
    </svg>
  );
}
