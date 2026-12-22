import React from "react";
import { BallTheme } from "@/config/portfolio";

interface PokeballIconProps {
  theme?: BallTheme | "standard" | "dark";
  className?: string;
}

const themeColors: Record<string, { primary: string; secondary: string; highlight: string }> = {
  standard: {
    primary: "#F43F5E",
    secondary: "#1E293B",
    highlight: "#38BDF8",
  },
  poke: {
    primary: "#EF4444",
    secondary: "#1E293B",
    highlight: "#FCA5A5",
  },
  great: {
    primary: "#0EA5E9",
    secondary: "#0F172A",
    highlight: "#7DD3FC",
  },
  master: {
    primary: "#A855F7",
    secondary: "#1E1B4B",
    highlight: "#E879F9",
  },
  ultra: {
    primary: "#F59E0B",
    secondary: "#1E293B",
    highlight: "#FDE68A",
  },
  safari: {
    primary: "#10B981",
    secondary: "#064E3B",
    highlight: "#6EE7B7",
  },
  dark: {
    primary: "#334155",
    secondary: "#0F172A",
    highlight: "#64748B",
  },
};

export function PokeballIcon({ theme = "standard", className = "w-5 h-5" }: PokeballIconProps) {
  const colors = themeColors[theme] ?? themeColors.standard;

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      shapeRendering="crispEdges"
    >
      {/* 8-bit Retro Arcade Power-Up Gem / Shield */}
      <rect x="7" y="2" width="10" height="2" fill={colors.primary} />
      <rect x="5" y="4" width="14" height="2" fill={colors.primary} />
      <rect x="3" y="6" width="18" height="12" fill={colors.secondary} stroke={colors.primary} strokeWidth="1.5" />
      <rect x="5" y="18" width="14" height="2" fill={colors.primary} />
      <rect x="7" y="20" width="10" height="2" fill={colors.primary} />
      {/* Inner pixel core */}
      <rect x="9" y="8" width="6" height="6" fill={colors.primary} />
      <rect x="10" y="9" width="2" height="2" fill={colors.highlight} />
    </svg>
  );
}
