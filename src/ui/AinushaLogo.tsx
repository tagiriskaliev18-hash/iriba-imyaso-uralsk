import React from 'react';

interface LogoProps {
  compact?: boolean;
}

/**
 * Circular black / sea-teal / crimson storefront badge matching @iribaimyasouralsk branding.
 */
export const AinushaLogo: React.FC<LogoProps> = ({ compact = false }) => {
  return (
    <span className={`ainusha-logo ${compact ? 'ainusha-logo--compact' : ''}`}>
      <svg
        viewBox="0 0 228 54"
        width={compact ? 182 : 220}
        height={compact ? 42 : 52}
        role="img"
        aria-label="И Рыба И Мясо — Уральск"
      >
        <circle cx="27" cy="27" r="24" fill="#1A2228" stroke="#C82829" strokeWidth="2.5" />
        <path
          d="M15 26 C21 19, 32 19, 38 26 C32 33, 21 33, 15 26 Z"
          fill="#117A82"
        />
        <path d="M36 26 L42 21 L42 31 Z" fill="#C82829" />
        <circle cx="21" cy="24.5" r="1.6" fill="#FFFFFF" />
        <text
          x="60"
          y="25.5"
          fill="#1A2228"
          fontFamily="'Cormorant Garamond', Georgia, serif"
          fontWeight="700"
          fontSize="19.5"
          letterSpacing="0.02em"
        >
          И РЫБА И МЯСО
        </text>
        <text
          x="60"
          y="42"
          fill="#117A82"
          fontFamily="'Manrope', sans-serif"
          fontWeight="700"
          fontSize="10.2"
          letterSpacing="0.08em"
        >
          УРАЛЬСК · КУРМАНГАЗЫ, 208
        </text>
      </svg>
    </span>
  );
};
