import React from 'react';
import type { ClassicalElement } from '../lib/solomonMath';

interface ElementalRadarProps {
  elements: Record<ClassicalElement, number>;
  size?: number;
}

const AXES: ClassicalElement[] = ['Fire', 'Air', 'Aether', 'Earth', 'Water'];

export function ElementalRadar({ elements, size = 260 }: ElementalRadarProps) {
  const cx = 140;
  const cy = 140;
  const maxR = 88;
  const levels = [0.25, 0.5, 0.75, 1];

  const pointFor = (idx: number, ratio: number): [number, number] => {
    const angle = ((idx * 360) / AXES.length - 90) * (Math.PI / 180);
    return [cx + maxR * ratio * Math.cos(angle), cy + maxR * ratio * Math.sin(angle)];
  };

  const dataPoints = AXES.map((axis, idx) => pointFor(idx, Math.max(0.08, elements[axis] / 100)));
  const dataPolygon = dataPoints.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');

  return (
    <div className="flex items-center justify-center" style={{ width: size, height: size }}>
      <svg
        viewBox="0 0 280 280"
        className="w-full h-full"
        role="img"
        aria-label={`Elemental balance radar: Fire ${elements.Fire}, Air ${elements.Air}, Aether ${elements.Aether}, Earth ${elements.Earth}, Water ${elements.Water}`}
      >
        {/* Concentric grid polygons */}
        {levels.map((ratio) => {
          const pts = AXES.map((_, idx) => pointFor(idx, ratio))
            .map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`)
            .join(' ');
          return (
            <polygon
              key={ratio}
              points={pts}
              fill="none"
              stroke="rgba(234,229,217,0.1)"
              strokeWidth="1"
            />
          );
        })}

        {/* Axis lines */}
        {AXES.map((axis, idx) => {
          const [x, y] = pointFor(idx, 1);
          const [lx, ly] = pointFor(idx, 1.24);
          return (
            <g key={axis}>
              <line
                x1={cx}
                y1={cy}
                x2={x}
                y2={y}
                stroke="rgba(234,229,217,0.12)"
                strokeWidth="1"
              />
              <text
                x={lx}
                y={ly - 4}
                textAnchor="middle"
                dominantBaseline="central"
                fontSize="11"
                fill="#EAE5D9"
                fontFamily="'Plus Jakarta Sans', sans-serif"
                fontWeight="500"
              >
                {axis}
              </text>
              <text
                x={lx}
                y={ly + 10}
                textAnchor="middle"
                dominantBaseline="central"
                fontSize="10"
                fill="#C8A054"
                fontFamily="'IBM Plex Mono', monospace"
              >
                {elements[axis]}
              </text>
            </g>
          );
        })}

        {/* Active data polygon */}
        <polygon
          points={dataPolygon}
          fill="rgba(200,160,84,0.18)"
          stroke="#C8A054"
          strokeWidth="1.6"
        />

        {/* Vertex markers */}
        {dataPoints.map(([x, y], idx) => (
          <circle
            key={AXES[idx]}
            cx={x}
            cy={y}
            r="3.2"
            fill="#0F1114"
            stroke="#C8A054"
            strokeWidth="1.6"
          />
        ))}
      </svg>
    </div>
  );
}
