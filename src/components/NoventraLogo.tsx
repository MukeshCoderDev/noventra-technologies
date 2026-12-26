import { useId } from 'react';

interface NoventraLogoProps {
  variant?: 'dark' | 'light';
  className?: string;
}

export function NoventraLogo({ variant = 'dark', className = '' }: NoventraLogoProps) {
  const isLightText = variant === 'light';
  const uid = useId().replace(/:/g, '');

  const leftLegId = `nv-left-${uid}`;
  const foldCrestId = `nv-fold-${uid}`;
  const diagonalId = `nv-diag-${uid}`;
  const rightLegId = `nv-right-${uid}`;
  const diamondFill = isLightText ? '#E6B055' : '#BD7D22';

  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none ${className}`}>
      <svg
        width="38"
        height="28"
        viewBox="0 0 64 46"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          {isLightText ? (
            <>
              <linearGradient id={leftLegId} x1="8" y1="41" x2="22" y2="8" gradientUnits="userSpaceOnUse">
                <stop stopColor="#146B70" />
                <stop offset="1" stopColor="#2E969B" />
              </linearGradient>
              <linearGradient id={foldCrestId} x1="12" y1="15" x2="31" y2="7" gradientUnits="userSpaceOnUse">
                <stop stopColor="#C98D2E" />
                <stop offset="0.48" stopColor="#F1CB7D" />
                <stop offset="1" stopColor="#D69A3A" />
              </linearGradient>
              <linearGradient id={diagonalId} x1="19" y1="12" x2="46" y2="39" gradientUnits="userSpaceOnUse">
                <stop stopColor="#09383C" />
                <stop offset="0.52" stopColor="#0F5A5F" />
                <stop offset="1" stopColor="#1D797E" />
              </linearGradient>
              <linearGradient id={rightLegId} x1="42" y1="40" x2="57" y2="5" gradientUnits="userSpaceOnUse">
                <stop stopColor="#13656A" />
                <stop offset="1" stopColor="#48ACB0" />
              </linearGradient>
            </>
          ) : (
            <>
              <linearGradient id={leftLegId} x1="8" y1="41" x2="22" y2="8" gradientUnits="userSpaceOnUse">
                <stop stopColor="#0B2326" />
                <stop offset="1" stopColor="#0F5E63" />
              </linearGradient>
              <linearGradient id={foldCrestId} x1="12" y1="15" x2="31" y2="7" gradientUnits="userSpaceOnUse">
                <stop stopColor="#A66B18" />
                <stop offset="0.45" stopColor="#E3AC4D" />
                <stop offset="1" stopColor="#BD7D22" />
              </linearGradient>
              <linearGradient id={diagonalId} x1="19" y1="12" x2="46" y2="39" gradientUnits="userSpaceOnUse">
                <stop stopColor="#051D20" />
                <stop offset="0.5" stopColor="#084145" />
                <stop offset="1" stopColor="#136368" />
              </linearGradient>
              <linearGradient id={rightLegId} x1="42" y1="40" x2="57" y2="5" gradientUnits="userSpaceOnUse">
                <stop stopColor="#063134" />
                <stop offset="1" stopColor="#1A757A" />
              </linearGradient>
            </>
          )}
        </defs>

        {/* Left rising ribbon leg */}
        <path
          d="M4 41L11.8 15C13.8 8.6 17.8 4.8 23.4 4.8C20.2 7.2 18.6 10.6 17.6 14.8L13.2 41H4Z"
          fill={`url(#${leftLegId})`}
        />

        {/* Right rising ribbon leg with rounded bottom curve */}
        <path
          d="M38.6 38.2C41.8 41.4 48.2 41.2 50.8 34.8L60 5H51.4L43.2 31.2C42.3 34 40.5 36.1 38.5 36.6L38.6 38.2Z"
          fill={`url(#${rightLegId})`}
        />

        {/* Diagonal central ribbon twist */}
        <path
          d="M17.8 14.2C20.6 9.8 25.2 10.4 28.6 13.4L46.8 30.8C49.5 33.4 49.8 37.6 46.5 40C43.6 42.1 39.6 41.5 36.8 38.6L19.6 18.8C17.8 16.8 16.9 15.6 17.8 14.2Z"
          fill={`url(#${diagonalId})`}
        />

        {/* Sunlit folded arch highlight across top-left bend */}
        <path
          d="M11.8 15.2C14.0 8.0 18.8 4.4 24.4 4.4C27.8 4.4 30.6 5.9 32.8 8.4L27.2 14.1C25.2 12.0 23.1 11.4 21.0 12.4C19.4 13.2 18.4 15.0 17.8 17.4L11.8 15.2Z"
          fill={`url(#${foldCrestId})`}
        />
      </svg>

      {/* Vertical hairline divider matching uploaded logo structure */}
      <span
        aria-hidden="true"
        className={`h-[26px] w-px shrink-0 ${isLightText ? 'bg-white/30' : 'bg-[#0B2326]/25'}`}
      />

      {/* Wordmark rendered in site's current CSS font (Plus Jakarta Sans) */}
      <span className="inline-flex flex-col leading-none">
        <span
          className={`inline-flex items-baseline text-[15.5px] font-bold tracking-[0.14em] leading-none ${
            isLightText ? 'text-white' : 'text-[#0B2326]'
          }`}
        >
          <span>NOVENTR</span>
          <svg
            viewBox="0 0 100 100"
            className="inline-block h-[0.74em] w-[0.76em] -ml-[0.04em] shrink-0"
            aria-hidden="true"
          >
            <path
              d="M6 100L44.5 2H55.5L94 100H78.5L50 24.5L21.5 100H6Z"
              fill="currentColor"
            />
            <polygon points="50,53 60,72 50,91 40,72" fill={diamondFill} />
          </svg>
          <span className="sr-only">A</span>
        </span>
        <span
          className={`text-[8.5px] font-semibold tracking-[0.31em] mt-[3px] ${
            isLightText ? 'text-[#E7DEC8]/80' : 'text-[#4B4437]'
          }`}
        >
          TECHNOLOGIES
        </span>
      </span>
    </span>
  );
}
