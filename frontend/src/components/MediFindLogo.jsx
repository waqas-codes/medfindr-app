import { useId } from 'react';

export default function MediFindLogo({
  size = 'md',
  variant = 'midnight',
}) {
  const isSmall = size === 'sm';
  const primaryBlue = variant === 'teal' ? '#087F79' : '#1E3A8A';
  const accentAmber = variant === 'teal' ? '#12A69A' : '#F59E0B';
  const textColor = variant === 'teal' ? 'text-[#172D35]' : 'text-[#0B1120]';

  const iconSize = isSmall ? 28 : 42;
  const rawId = useId();
  const maskId = `medifind-ring-mask-${rawId.replace(/:/g, '')}`;

  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          {/* Mask carves a clean transparent gap around the location pin */}
          <mask id={maskId}>
            <rect x="0" y="0" width="64" height="64" fill="white" />
            <path
              d="M46 4.5C39.6 4.5 34.5 9.6 34.5 16C34.5 23.8 46 34.5 46 34.5C46 34.5 57.5 23.8 57.5 16C57.5 9.6 52.4 4.5 46 4.5Z"
              fill="black"
            />
          </mask>
        </defs>

        {/* Magnifying glass ring & handle */}
        <g mask={`url(#${maskId})`}>
          <circle
            cx="26.5"
            cy="33.5"
            r="18.5"
            stroke={primaryBlue}
            strokeWidth="4.8"
          />
          <line
            x1="40.5"
            y1="47.5"
            x2="52.5"
            y2="59.5"
            stroke={primaryBlue}
            strokeWidth="6.5"
            strokeLinecap="round"
          />
        </g>

        {/* Subtle lens reflection */}
        <path
          d="M15 27.5C16.8 22.8 20.8 19.6 25.5 18.8"
          stroke="#CBD5E1"
          strokeWidth="2.2"
          strokeLinecap="round"
        />

        {/* Diagonal medicine capsule inside lens */}
        <g transform="rotate(-45 26.5 33.5)">
          {/* Left blue half */}
          <path
            d="M20 27.5H26.5V39.5H20C16.6863 39.5 14 36.8137 14 33.5C14 30.1863 16.6863 27.5 20 27.5Z"
            fill={primaryBlue}
          />
          {/* Right amber half */}
          <path
            d="M26.5 27.5H33C36.3137 27.5 39 30.1863 39 33.5C39 36.8137 36.3137 39.5 33 39.5H26.5V27.5Z"
            fill={accentAmber}
          />
          {/* Subtle gloss highlight */}
          <line
            x1="18.5"
            y1="30.5"
            x2="34.5"
            y2="30.5"
            stroke="#FFFFFF"
            strokeOpacity="0.55"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </g>

        {/* Location pin at top-right */}
        <path
          d="M46 7.5C41.3056 7.5 37.5 11.3056 37.5 16C37.5 21.8 46 30.5 46 30.5C46 30.5 54.5 21.8 54.5 16C54.5 11.3056 50.6944 7.5 46 7.5Z"
          fill={accentAmber}
        />
        <circle cx="46" cy="16" r="3.4" fill="#FFFFFF" />
      </svg>

      <span
        className={`font-extrabold tracking-tight leading-none ${textColor} ${
          isSmall ? 'text-[17px]' : 'text-[26px]'
        }`}
      >
        MediFind
      </span>
    </div>
  );
}
