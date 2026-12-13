"use client";

import { useState } from "react";
import type { RadarStat } from "@/config/portfolio";

interface RadarChartProps {
  stats: RadarStat[];
}

export function RadarChart({ stats }: RadarChartProps) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const size = 180;
  const center = size / 2;
  const maxRadius = 52;
  const levels = [0.33, 0.66, 1];
  const count = stats.length;

  const getPoint = (index: number, valueRatio: number) => {
    const angle = (Math.PI * 2 * index) / count - Math.PI / 2;
    return {
      x: center + Math.cos(angle) * maxRadius * valueRatio,
      y: center + Math.sin(angle) * maxRadius * valueRatio,
    };
  };

  const dataPoints = stats.map((stat, idx) => getPoint(idx, stat.value / 100));
  const polygonPoints = dataPoints.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");

  return (
    <div className="relative flex flex-col items-center justify-center rounded-xl border border-cyan-400/30 bg-[#0B0F19]/85 p-2 backdrop-blur-md shadow-[0_0_24px_rgba(34,211,238,0.18)]">
      <svg
        viewBox={`0 0 ${size} ${size}`}
        className="h-36 w-36 sm:h-40 sm:w-40 overflow-visible"
        role="img"
        aria-label="Trainer stat pentagon chart"
      >
        {/* Concentric Pentagon Webs */}
        {levels.map((ratio, levelIdx) => {
          const pts = stats
            .map((_, idx) => {
              const p = getPoint(idx, ratio);
              return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
            })
            .join(" ");
          return (
            <polygon
              key={levelIdx}
              points={pts}
              fill="none"
              stroke="rgba(148, 163, 184, 0.25)"
              strokeWidth="1"
            />
          );
        })}

        {/* Axis Lines */}
        {stats.map((_, idx) => {
          const outer = getPoint(idx, 1);
          return (
            <line
              key={idx}
              x1={center}
              y1={center}
              x2={outer.x}
              y2={outer.y}
              stroke="rgba(148, 163, 184, 0.2)"
              strokeWidth="1"
            />
          );
        })}

        {/* Filled Stat Polygon */}
        <polygon
          points={polygonPoints}
          fill="rgba(56, 189, 248, 0.35)"
          stroke="#38BDF8"
          strokeWidth="2"
          strokeLinejoin="round"
        />

        {/* Labels */}
        {stats.map((stat, idx) => {
          const labelPos = getPoint(idx, 1.32);
          return (
            <text
              key={stat.label}
              x={labelPos.x}
              y={labelPos.y}
              textAnchor="middle"
              dominantBaseline="middle"
              className="fill-slate-300 text-[9px] font-semibold tracking-wide"
            >
              {stat.label}
            </text>
          );
        })}

        {/* Interactive Vertices */}
        {dataPoints.map((pt, idx) => (
          <g
            key={stats[idx].label}
            onMouseEnter={() => setHoveredIdx(idx)}
            onMouseLeave={() => setHoveredIdx(null)}
            className="cursor-pointer"
          >
            <circle cx={pt.x} cy={pt.y} r="8" fill="transparent" />
            <circle
              cx={pt.x}
              cy={pt.y}
              r={hoveredIdx === idx ? "4.5" : "3"}
              fill={hoveredIdx === idx ? "#FDE68A" : "#38BDF8"}
              stroke="#0B0F19"
              strokeWidth="1.5"
            />
          </g>
        ))}
      </svg>

      {hoveredIdx !== null && (
        <div className="pointer-events-none absolute -top-7 rounded-md border border-cyan-400/40 bg-[#131A2A] px-2 py-0.5 font-mono text-[10px] font-semibold text-cyan-300 shadow-lg">
          {stats[hoveredIdx].label}: {stats[hoveredIdx].value}/100
        </div>
      )}
    </div>
  );
}
