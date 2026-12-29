import React from 'react';

interface AltarDiagramSvgProps {
  north: string;
  east: string;
  south: string;
  west: string;
  center: string;
  candleHex: string;
  size?: number;
}

/**
 * Engraved brass-and-slate directional altar layout plate
 * mapping North (Earth), East (Air), South (Fire), West (Water), and Center focal vessel.
 */
export function AltarDiagramSvg({
  north,
  east,
  south,
  west,
  center,
  candleHex,
  size = 290,
}: AltarDiagramSvgProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 320 320"
      className="h-auto w-full max-w-[300px]"
      role="img"
      aria-label={`Directional altar layout showing North (${north}), East (${east}), South (${south}), West (${west}), and Center (${center}).`}
    >
      {/* Outer brass sanctum rings */}
      <circle cx="160" cy="160" r="144" fill="#0F1114" stroke="#EAE5D9" strokeOpacity="0.14" strokeWidth="1" />
      <circle cx="160" cy="160" r="126" fill="none" stroke="#C8A054" strokeOpacity="0.28" strokeWidth="1" strokeDasharray="3 5" />

      {/* Cardinal compass axes */}
      <line x1="160" y1="36" x2="160" y2="284" stroke="#EAE5D9" strokeOpacity="0.1" strokeWidth="1" />
      <line x1="36" y1="160" x2="284" y2="160" stroke="#EAE5D9" strokeOpacity="0.1" strokeWidth="1" />

      {/* Center focal vessel / sigil square */}
      <rect x="110" y="114" width="100" height="92" rx="10" fill="#16191F" stroke="#C8A054" strokeOpacity="0.55" strokeWidth="1.2" />
      <circle cx="160" cy="160" r="24" fill="none" stroke="#C8A054" strokeOpacity="0.28" strokeWidth="1" />
      <text x="160" y="148" textAnchor="middle" fill="#C8A054" fontSize="8.5" fontFamily="'IBM Plex Mono', monospace" letterSpacing="1">
        CENTER
      </text>
      {(() => {
        const words = center.split(/\s+/);
        const mid = Math.ceil(words.length / 2);
        const line1 = words.length > 2 ? words.slice(0, mid).join(' ') : center;
        const line2 = words.length > 2 ? words.slice(mid).join(' ') : '';
        return (
          <>
            <text x="160" y={line2 ? '163' : '168'} textAnchor="middle" fill="#EAE5D9" fontSize="9.2" fontFamily="'Plus Jakarta Sans', sans-serif">
              {line1}
            </text>
            {line2 && (
              <text x="160" y="176" textAnchor="middle" fill="#EAE5D9" fontSize="9.2" fontFamily="'Plus Jakarta Sans', sans-serif">
                {line2}
              </text>
            )}
          </>
        );
      })()}

      {/* North — Earth */}
      <circle cx="160" cy="60" r="16" fill="#1C2028" stroke="#EAE5D9" strokeOpacity="0.35" strokeWidth="1" />
      <text x="160" y="63.5" textAnchor="middle" fill="#C8A054" fontSize="10" fontFamily="'IBM Plex Mono', monospace">
        N
      </text>
      <text x="160" y="90" textAnchor="middle" fill="#A9ACB2" fontSize="9.5" fontFamily="'Plus Jakarta Sans', sans-serif">
        {north}
      </text>

      {/* South — Fire / Candle */}
      <circle cx="160" cy="258" r="16" fill={candleHex} stroke="#C8A054" strokeWidth="1.4" />
      <circle cx="160" cy="258" r="4" fill="#0F1114" fillOpacity="0.5" />
      <text x="160" y="232" textAnchor="middle" fill="#EAE5D9" fontSize="9.5" fontFamily="'Plus Jakarta Sans', sans-serif">
        {south}
      </text>
      <text x="160" y="294" textAnchor="middle" fill="#C8A054" fontSize="10" fontFamily="'IBM Plex Mono', monospace">
        S · FLAME
      </text>

      {/* West — Water */}
      <circle cx="62" cy="160" r="16" fill="#1C2028" stroke="#7AA2D4" strokeOpacity="0.65" strokeWidth="1.2" />
      <text x="62" y="163.5" textAnchor="middle" fill="#EAE5D9" fontSize="10" fontFamily="'IBM Plex Mono', monospace">
        W
      </text>
      <text x="62" y="191" textAnchor="middle" fill="#A9ACB2" fontSize="9.2" fontFamily="'Plus Jakarta Sans', sans-serif">
        {west}
      </text>

      {/* East — Air / Incense */}
      <circle cx="258" cy="160" r="16" fill="#1C2028" stroke="#D9B978" strokeOpacity="0.65" strokeWidth="1.2" />
      <text x="258" y="163.5" textAnchor="middle" fill="#EAE5D9" fontSize="10" fontFamily="'IBM Plex Mono', monospace">
        E
      </text>
      <text x="258" y="191" textAnchor="middle" fill="#A9ACB2" fontSize="9.2" fontFamily="'Plus Jakarta Sans', sans-serif">
        {east}
      </text>
    </svg>
  );
}
