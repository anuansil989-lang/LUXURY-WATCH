import React from 'react';

export function BrandMark({ className = '' }) {
  return (
    <svg
      className={className}
      width="24"
      height="24"
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle cx="14" cy="14" r="11.5" stroke="#C6A15B" strokeWidth="1" strokeOpacity="0.85" />
      <circle cx="14" cy="14" r="7.5" stroke="#9C7944" strokeWidth="0.6" strokeOpacity="0.55" />
      <line x1="14" y1="2.5" x2="14" y2="5.5" stroke="#C6A15B" strokeWidth="1" />
      <line x1="14" y1="22.5" x2="14" y2="25.5" stroke="#C6A15B" strokeWidth="1" />
      <line x1="2.5" y1="14" x2="5.5" y2="14" stroke="#C6A15B" strokeWidth="1" />
      <line x1="22.5" y1="14" x2="25.5" y2="14" stroke="#C6A15B" strokeWidth="1" />
      <line x1="14" y1="14" x2="14" y2="8.5" stroke="#F0E9DC" strokeWidth="0.9" strokeLinecap="round" />
      <line x1="14" y1="14" x2="18.2" y2="11.8" stroke="#C6A15B" strokeWidth="0.9" strokeLinecap="round" />
      <circle cx="14" cy="14" r="1.2" fill="#C6A15B" />
    </svg>
  );
}
