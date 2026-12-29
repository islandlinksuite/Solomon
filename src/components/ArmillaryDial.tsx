import React from 'react';
import type { EphemerisSnapshot } from '../lib/solomonMath';

interface ArmillaryDialProps {
  ephemeris: EphemerisSnapshot;
  size?: number;
  compact?: boolean;
}

const SIGN_GLYPHS = ['♈︎', '♉︎', '♊︎', '♋︎', '♌︎', '♍︎', '♎︎', '♏︎', '♐︎', '♑︎', '♒︎', '♓︎'];

/**
 * Custom engraved brass-and-obsidian armillary dial rendering ecliptic sign
 * positions, lunar phase illumination, and the current planetary hour vector.
 */
export function ArmillaryDial({ ephemeris, size = 260, compact = false }: ArmillaryDialProps) {
  const cx = 160;
  const cy = 160;
  const outerR = 142;
  const signRingR = 124;
  const eclipticR = 104;
  const hourRingR = 76;

  // Map ecliptic longitude (0° Aries at left/east ascending or top)
  const degToRad = (deg: number) => ((deg - 90) * Math.PI) / 180;

  const sunRad = degToRad(ephemeris.sun.longitude);
  const sunX = cx + eclipticR * Math.cos(sunRad);
  const sunY = cy + eclipticR * Math.sin(sunRad);

  const moonRad = degToRad(ephemeris.moon.longitude);
  const moonX = cx + (eclipticR - 14) * Math.cos(moonRad);
  const moonY = cy + (eclipticR - 14) * Math.sin(moonRad);

  // Active planetary hour position around inner 24-division dial
  const hourDeg = (ephemeris.activeHour.index / 24) * 360;
  const hourRad = degToRad(hourDeg);
  const hourX = cx + hourRingR * Math.cos(hourRad);
  const hourY = cy + hourRingR * Math.sin(hourRad);

  // Subtle lunar terminator visualization
  const phaseFraction = ephemeris.lunarPhase.phaseAngleDeg / 360;
  const illumX = Math.cos(ephemeris.lunarPhase.phaseAngleDeg * (Math.PI / 180)) * 22;

  return (
    <div
      className="relative flex items-center justify-center select-none"
      style={{ width: size, height: size }}
      aria-label={`Armillary dial showing Sun in ${ephemeris.sun.sign}, Moon ${ephemeris.lunarPhase.phaseName}, Hour of ${ephemeris.activeHour.ruler}`}
    >
      <svg
        viewBox="0 0 320 320"
        className="w-full h-full"
        role="img"
        aria-hidden="false"
      >
        {/* Engraved slate plate base */}
        <circle cx={cx} cy={cy} r={outerR + 6} fill="#14171C" stroke="rgba(234,229,217,0.12)" strokeWidth="1" />
        <circle cx={cx} cy={cy} r={outerR} fill="none" stroke="rgba(200,160,84,0.34)" strokeWidth="1" />
        <circle cx={cx} cy={cy} r={eclipticR} fill="none" stroke="rgba(234,229,217,0.14)" strokeWidth="1" />
        <circle cx={cx} cy={cy} r={hourRingR} fill="none" stroke="rgba(234,229,217,0.1)" strokeWidth="1" strokeDasharray="2 4" />
        <circle cx={cx} cy={cy} r={34} fill="#0F1114" stroke="rgba(200,160,84,0.28)" strokeWidth="1" />

        {/* Subtle geometric hexagram construction lines (proportion motif) */}
        {!compact && (
          <g stroke="rgba(200,160,84,0.12)" strokeWidth="0.75" fill="none">
            <polygon
              points={[0, 120, 240]
                .map((a) => `${cx + hourRingR * Math.cos(degToRad(a))},${cy + hourRingR * Math.sin(degToRad(a))}`)
                .join(' ')}
            />
            <polygon
              points={[60, 180, 300]
                .map((a) => `${cx + hourRingR * Math.cos(degToRad(a))},${cy + hourRingR * Math.sin(degToRad(a))}`)
                .join(' ')}
            />
          </g>
        )}

        {/* 12 Zodiac divisions & glyphs */}
        {SIGN_GLYPHS.map((glyph, idx) => {
          const boundaryRad = degToRad(idx * 30);
          const x1 = cx + eclipticR * Math.cos(boundaryRad);
          const y1 = cy + eclipticR * Math.sin(boundaryRad);
          const x2 = cx + outerR * Math.cos(boundaryRad);
          const y2 = cy + outerR * Math.sin(boundaryRad);

          const midRad = degToRad(idx * 30 + 15);
          const gx = cx + signRingR * Math.cos(midRad);
          const gy = cy + signRingR * Math.sin(midRad);
          const isSunSign = Math.floor(ephemeris.sun.longitude / 30) === idx;

          return (
            <g key={glyph}>
              <line
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="rgba(234,229,217,0.14)"
                strokeWidth="0.8"
              />
              <text
                x={gx}
                y={gy}
                textAnchor="middle"
                dominantBaseline="central"
                fontSize={compact ? 11 : 13}
                fill={isSunSign ? '#C8A054' : 'rgba(234,229,217,0.52)'}
                fontFamily="serif"
              >
                {glyph}
              </text>
            </g>
          );
        })}

        {/* Sun-Moon aspect chord */}
        <line
          x1={sunX}
          y1={sunY}
          x2={moonX}
          y2={moonY}
          stroke="rgba(200,160,84,0.3)"
          strokeWidth="0.9"
          strokeDasharray="3 3"
        />

        {/* Hour marker ticks (24 divisions) */}
        {Array.from({ length: 24 }).map((_, i) => {
          const rad = degToRad((i / 24) * 360);
          const isActive = i === ephemeris.activeHour.index;
          const inner = isActive ? hourRingR - 7 : hourRingR - 3;
          const outer = isActive ? hourRingR + 5 : hourRingR + 2;
          return (
            <line
              key={i}
              x1={cx + inner * Math.cos(rad)}
              y1={cy + inner * Math.sin(rad)}
              x2={cx + outer * Math.cos(rad)}
              y2={cy + outer * Math.sin(rad)}
              stroke={isActive ? '#C8A054' : 'rgba(234,229,217,0.22)'}
              strokeWidth={isActive ? 2 : 0.8}
            />
          );
        })}

        {/* Active planetary hour vector */}
        <line
          x1={cx}
          y1={cy}
          x2={hourX}
          y2={hourY}
          stroke="rgba(200,160,84,0.55)"
          strokeWidth="1.2"
        />
        <circle cx={hourX} cy={hourY} r="3.5" fill="#C8A054" />

        {/* Sun marker */}
        <line
          x1={cx}
          y1={cy}
          x2={sunX}
          y2={sunY}
          stroke="rgba(200,160,84,0.22)"
          strokeWidth="0.75"
        />
        <circle cx={sunX} cy={sunY} r="7" fill="#0F1114" stroke="#C8A054" strokeWidth="1.6" />
        <circle cx={sunX} cy={sunY} r="2.2" fill="#C8A054" />

        {/* Moon marker */}
        <circle cx={moonX} cy={moonY} r="5.5" fill="#0F1114" stroke="#EAE5D9" strokeWidth="1.2" />
        <path
          d={`M ${moonX} ${moonY - 4.5} A 4.5 4.5 0 0 ${phaseFraction <= 0.5 ? 1 : 0} ${moonX} ${moonY + 4.5} Z`}
          fill="#EAE5D9"
        />

        {/* Center lunar disc readout */}
        <g clipPath="url(#solomon-moon-clip)">
          <defs>
            <clipPath id="solomon-moon-clip">
              <circle cx={cx} cy={cy} r="22" />
            </clipPath>
          </defs>
          <circle cx={cx} cy={cy} r="22" fill="#1C2028" />
          <circle
            cx={cx + (ephemeris.lunarPhase.isWaxing ? illumX : -illumX)}
            cy={cy}
            r="22"
            fill={ephemeris.lunarPhase.illuminationPct > 50 ? 'rgba(234,229,217,0.88)' : 'rgba(234,229,217,0.12)'}
          />
          {ephemeris.lunarPhase.illuminationPct > 50 ? (
            <ellipse
              cx={cx}
              cy={cy}
              rx={Math.abs(illumX)}
              ry="22"
              fill="rgba(234,229,217,0.88)"
            />
          ) : (
            <circle cx={cx} cy={cy} r="22" fill="#1A1E25" opacity="0.4" />
          )}
        </g>

        {/* Crisp center planetary ruler glyph */}
        <circle cx={cx} cy={cy} r="22" fill="#0F1114" fillOpacity="0.6" stroke="rgba(200,160,84,0.45)" strokeWidth="1" />
        <text
          x={cx}
          y={cy - 2}
          textAnchor="middle"
          dominantBaseline="central"
          fontSize="18"
          fill="#EAE5D9"
          fontFamily="serif"
        >
          {ephemeris.activeHour.symbol}
        </text>
        <text
          x={cx}
          y={cy + 14}
          textAnchor="middle"
          dominantBaseline="central"
          fontSize="7"
          fill="#C8A054"
          fontFamily="'IBM Plex Mono', monospace"
          letterSpacing="0.08em"
        >
          G{ephemeris.sun.enochGate}
        </text>
      </svg>
    </div>
  );
}
