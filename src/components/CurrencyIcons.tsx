interface CurrencyIconProps {
  className?: string;
  size?: number;
}

/**
 * Crisp geometric PIX emblem (4 rounded diamonds arranged in a 45° cross)
 * matching the ONCOIN PIX & USDT visual identity.
 */
export function PixIcon({ className = '', size = 14 }: CurrencyIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <g transform="rotate(45 12 12)">
        <rect x="4.2" y="4.2" width="6.4" height="6.4" rx="1.8" />
        <rect x="13.4" y="4.2" width="6.4" height="6.4" rx="1.8" />
        <rect x="4.2" y="13.4" width="6.4" height="6.4" rx="1.8" />
        <rect x="13.4" y="13.4" width="6.4" height="6.4" rx="1.8" />
      </g>
    </svg>
  );
}

/**
 * Crisp geometric USDT (Tether) emblem (bold T with horizontal elliptical ring)
 * matching the ONCOIN PIX & USDT visual identity.
 */
export function UsdtIcon({ className = '', size = 14 }: CurrencyIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect x="4.5" y="3.8" width="15" height="3.2" rx="0.4" fill="currentColor" />
      <rect x="10.2" y="6.2" width="3.6" height="14.2" rx="0.4" fill="currentColor" />
      <path
        d="M9.4 9.5C5.6 9.9 3 11.1 3 12.6C3 14.3 7 15.6 12 15.6C17 15.6 21 14.3 21 12.6C21 11.1 18.4 9.9 14.6 9.5"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
    </svg>
  );
}
