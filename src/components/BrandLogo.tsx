import React from 'react';

interface BrandLogoProps {
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ className = '' }) => {
  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none ${className}`}>
      <svg
        width="30"
        height="30"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <linearGradient id="afp-hex-grad" x1="4" y1="2" x2="32" y2="34" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#22D3EE" />
            <stop offset="55%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#8B5CF6" />
          </linearGradient>
          <linearGradient id="afp-core-grad" x1="18" y1="9" x2="18" y2="27" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#E0F2FE" />
            <stop offset="100%" stopColor="#3B82F6" />
          </linearGradient>
        </defs>
        <path
          d="M18 2.5L31.5 10.25V25.75L18 33.5L4.5 25.75V10.25L18 2.5Z"
          fill="#091022"
          stroke="url(#afp-hex-grad)"
          strokeWidth="2"
        />
        {/* Precision reticle ticks */}
        <path d="M18 5.5V8.5M18 27.5V30.5M7.5 18H10.5M25.5 18H28.5" stroke="#22D3EE" strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.65" />
        {/* Forged A-blade core */}
        <path
          d="M18 10L25 25H21.4L19.9 21.6H16.1L14.6 25H11L18 10ZM18 15.2L16.85 18.7H19.15L18 15.2Z"
          fill="url(#afp-core-grad)"
        />
      </svg>
      <span className="font-display text-[17px] font-bold tracking-[0.06em] text-white">
        AIM FORGE <span className="text-cyan-400">PRO</span>
      </span>
    </span>
  );
};
