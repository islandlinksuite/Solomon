import React from 'react';

interface SacredGeometrySvgProps {
  plateId: 'flower' | 'vesica' | 'metatron' | 'yantra' | string;
  size?: number;
}

export function SacredGeometrySvg({ plateId, size = 180 }: SacredGeometrySvgProps) {
  const c = 100;

  return (
    <svg
      viewBox="0 0 200 200"
      width={size}
      height={size}
      className="mx-auto"
      role="img"
      aria-label={`Sacred geometry plate: ${plateId}`}
    >
      <circle cx={c} cy={c} r="94" fill="#111419" stroke="rgba(234,229,217,0.1)" strokeWidth="1" />
      <circle cx={c} cy={c} r="86" fill="none" stroke="rgba(200,160,84,0.28)" strokeWidth="0.8" />

      {plateId === 'vesica' && (
        <g fill="none" stroke="#C8A054" strokeWidth="1.2">
          <circle cx={c - 22} cy={c} r="44" opacity="0.85" />
          <circle cx={c + 22} cy={c} r="44" opacity="0.85" />
          <line x1={c} y1={c - 56} x2={c} y2={c + 56} stroke="rgba(234,229,217,0.28)" strokeDasharray="3 3" />
          <line x1={c - 66} y1={c} x2={c + 66} y2={c} stroke="rgba(234,229,217,0.2)" />
        </g>
      )}

      {plateId === 'flower' && (
        <g fill="none" stroke="#C8A054" strokeWidth="0.9" opacity="0.85">
          <circle cx={c} cy={c} r="28" />
          {[0, 60, 120, 180, 240, 300].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            return (
              <circle
                key={`r1-${deg}`}
                cx={c + 28 * Math.cos(rad)}
                cy={c + 28 * Math.sin(rad)}
                r="28"
              />
            );
          })}
          {[30, 90, 150, 210, 270, 330].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            return (
              <circle
                key={`r2-${deg}`}
                cx={c + 48.5 * Math.cos(rad)}
                cy={c + 48.5 * Math.sin(rad)}
                r="28"
                opacity="0.45"
              />
            );
          })}
          <circle cx={c} cy={c} r="56" stroke="rgba(234,229,217,0.3)" />
        </g>
      )}

      {plateId === 'metatron' && (() => {
        const pts: Array<[number, number]> = [[c, c]];
        [0, 60, 120, 180, 240, 300].forEach((deg) => {
          const rad = ((deg - 90) * Math.PI) / 180;
          pts.push([c + 32 * Math.cos(rad), c + 32 * Math.sin(rad)]);
          pts.push([c + 64 * Math.cos(rad), c + 64 * Math.sin(rad)]);
        });
        return (
          <g>
            {pts.map(([x1, y1], i) =>
              pts.slice(i + 1).map(([x2, y2], j) => (
                <line
                  key={`${i}-${j}`}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke="rgba(200,160,84,0.22)"
                  strokeWidth="0.65"
                />
              ))
            )}
            {pts.map(([x, y], i) => (
              <circle
                key={i}
                cx={x}
                cy={y}
                r="14"
                fill="none"
                stroke="#C8A054"
                strokeWidth="0.9"
                opacity="0.82"
              />
            ))}
          </g>
        );
      })()}

      {plateId === 'yantra' && (
        <g fill="none" stroke="#C8A054" strokeWidth="1">
          <rect x="28" y="28" width="144" height="144" stroke="rgba(234,229,217,0.22)" />
          <circle cx={c} cy={c} r="64" stroke="rgba(200,160,84,0.4)" />
          <polygon points="100,38 154,132 46,132" opacity="0.9" />
          <polygon points="100,162 46,68 154,68" opacity="0.9" />
          <polygon points="100,56 142,126 58,126" opacity="0.7" />
          <polygon points="100,144 58,74 142,74" opacity="0.7" />
          <polygon points="100,74 128,118 72,118" opacity="0.6" />
          <polygon points="100,126 72,82 128,82" opacity="0.6" />
          <circle cx={c} cy={c} r="2.8" fill="#EAE5D9" stroke="none" />
        </g>
      )}
    </svg>
  );
}
