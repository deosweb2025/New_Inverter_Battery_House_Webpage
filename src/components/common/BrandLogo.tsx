import React from 'react';

interface BrandLogoProps {
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ className = 'h-11 w-11' }) => {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="New Inverter Battery House Logo"
    >
      <defs>
        <linearGradient id="nibh-gold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FDE047" />
          <stop offset="50%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
        <linearGradient id="nibh-sky" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#0284C7" />
        </linearGradient>
        <linearGradient id="nibh-navy" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#13294B" />
          <stop offset="100%" stopColor="#071120" />
        </linearGradient>
      </defs>

      {/* Outer Hexagonal Power Shield */}
      <path
        d="M32 4L56 17V47L32 60L8 47V17L32 4Z"
        fill="url(#nibh-navy)"
        stroke="url(#nibh-gold)"
        strokeWidth="2.4"
      />

      {/* Inner Precision Ring */}
      <path
        d="M32 10L50 20V44L32 54L14 44V20L32 10Z"
        stroke="url(#nibh-sky)"
        strokeOpacity="0.45"
        strokeWidth="1.2"
      />

      {/* Dynamic Lightning Bolt */}
      <path
        d="M35.5 16L22 34.5H31.5L28.5 48L42 29.5H32.5L35.5 16Z"
        fill="url(#nibh-gold)"
      />
    </svg>
  );
};
