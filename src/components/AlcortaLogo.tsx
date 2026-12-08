import { useId } from 'react';

interface AlcortaLogoProps {
  size?: number;
  showWordmark?: boolean;
  variant?: 'default' | 'inverted';
  className?: string;
}

/**
 * Vector emblem faithful to the Alcorta Tenis Club circular badge:
 * split top chalk arc + bottom dark charcoal arc with "ALCORTA TENIS",
 * centered tennis ball with S-curve seam and terracotta/amber clay glow.
 */
export function AlcortaLogo({
  size = 48,
  showWordmark = true,
  variant = 'default',
  className = '',
}: AlcortaLogoProps) {
  const uid = useId().replace(/:/g, '');
  const topArcId = `alcorta-top-${uid}`;
  const bottomArcId = `alcorta-bottom-${uid}`;
  const clayGlowId = `alcorta-clay-glow-${uid}`;
  const outerGlowId = `alcorta-outer-glow-${uid}`;
  const innerClipId = `alcorta-inner-clip-${uid}`;

  const titleColor = variant === 'inverted' ? 'text-[#F7F5F0]' : 'text-[#181715]';
  const subtitleColor = variant === 'inverted' ? 'text-[#E07B39]' : 'text-[#C83326]';

  return (
    <div className={`inline-flex items-center gap-2.5 sm:gap-3 min-w-0 select-none ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 200 200"
        role="img"
        aria-label="Emblema oficial de Alcorta Tenis Club"
        className="shrink-0 overflow-visible"
      >
        <defs>
          {/* Outer terracotta aura echoing the illuminated club badge */}
          <radialGradient id={outerGlowId} cx="50%" cy="50%" r="55%">
            <stop offset="68%" stopColor="#C83326" stopOpacity="0.45" />
            <stop offset="88%" stopColor="#C85A32" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#C85A32" stopOpacity="0" />
          </radialGradient>

          {/* Inner clay & chalk gradient inside the tennis ball medallion */}
          <radialGradient id={clayGlowId} cx="35%" cy="28%" r="76%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="44%" stopColor="#F7F5F0" />
            <stop offset="72%" stopColor="#E68A3E" />
            <stop offset="92%" stopColor="#C84A26" />
            <stop offset="100%" stopColor="#9E2A1F" />
          </radialGradient>

          {/* Arched text paths */}
          <path id={topArcId} d="M 32,100 A 68,68 0 0,1 168,100" />
          <path id={bottomArcId} d="M 27,104 A 73,73 0 0,0 173,104" />

          <clipPath id={innerClipId}>
            <circle cx="100" cy="100" r="53" />
          </clipPath>
        </defs>

        {/* Subtle clay halo */}
        <circle cx="100" cy="100" r="98" fill={`url(#${outerGlowId})`} />

        {/* Outer ring base (top chalk half) */}
        <path
          d="M 12,100 A 88,88 0 0,1 188,100 Z"
          fill="#F7F5F0"
          stroke="#181715"
          strokeWidth="2.5"
        />

        {/* Outer ring base (bottom dark charcoal half) */}
        <path
          d="M 12,100 A 88,88 0 0,0 188,100 Z"
          fill="#1B1A18"
          stroke="#181715"
          strokeWidth="2.5"
        />

        {/* Equator divider line */}
        <line x1="12" y1="100" x2="188" y2="100" stroke="#181715" strokeWidth="3" />

        {/* Outer rim highlight */}
        <circle
          cx="100"
          cy="100"
          r="88"
          fill="none"
          stroke="#C85A32"
          strokeWidth="2"
          opacity="0.7"
        />

        {/* Top arched text: ALCORTA TENIS */}
        <text
          fill="#9E2A1F"
          fontFamily="'Barlow Condensed', sans-serif"
          fontWeight="800"
          fontSize="21.5"
          letterSpacing="2.4"
        >
          <textPath href={`#${topArcId}`} startOffset="50%" textAnchor="middle">
            ALCORTA TENIS
          </textPath>
        </text>

        {/* Bottom arched text: ALCORTA TENIS */}
        <text
          fill="#F7F5F0"
          fontFamily="'Barlow Condensed', sans-serif"
          fontWeight="800"
          fontSize="21.5"
          letterSpacing="2.4"
        >
          <textPath href={`#${bottomArcId}`} startOffset="50%" textAnchor="middle">
            ALCORTA TENIS
          </textPath>
        </text>

        {/* Center tennis ball medallion */}
        <circle
          cx="100"
          cy="100"
          r="55"
          fill="#181715"
        />
        <circle
          cx="100"
          cy="100"
          r="52"
          fill={`url(#${clayGlowId})`}
        />

        {/* S-curve seam of the tennis ball */}
        <g clipPath={`url(#${innerClipId})`}>
          <path
            d="M 110,44 C 110,72 78,86 78,116 C 78,136 90,152 104,160"
            fill="none"
            stroke="#1B1A18"
            strokeWidth="8.5"
            strokeLinecap="round"
          />
          <path
            d="M 110,44 C 110,72 78,86 78,116 C 78,136 90,152 104,160"
            fill="none"
            stroke="#3C251D"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.45"
          />
        </g>

        {/* Crisp inner ring border */}
        <circle
          cx="100"
          cy="100"
          r="52.5"
          fill="none"
          stroke="#181715"
          strokeWidth="3"
        />
      </svg>

      {showWordmark && (
        <div className="flex flex-col leading-none min-w-0">
          <span
            className={`font-display text-lg sm:text-2xl font-extrabold tracking-wide uppercase truncate ${titleColor}`}
          >
            Alcorta Tenis Club
          </span>
          <span
            className={`font-mono text-[9px] sm:text-[11px] font-semibold tracking-[0.1em] sm:tracking-[0.2em] uppercase mt-0.5 truncate ${subtitleColor}`}
          >
            Castelar · Polvo de ladrillo &amp; Pádel
          </span>
        </div>
      )}
    </div>
  );
}
