import type { BallTheme } from "@/config/portfolio";

interface PokeballIconProps {
  theme?: BallTheme | "standard" | "dark";
  className?: string;
}

export function PokeballIcon({ theme = "standard", className = "w-5 h-5" }: PokeballIconProps) {
  const palette: Record<
    BallTheme | "standard" | "dark",
    { top: string; accent?: string; band: string; bottom: string; center: string }
  > = {
    standard: {
      top: "#EF4444",
      band: "#0F172A",
      bottom: "#F8FAFC",
      center: "#FFFFFF",
    },
    dark: {
      top: "#1E293B",
      band: "#0B0F19",
      bottom: "#334155",
      center: "#38BDF8",
    },
    poke: {
      top: "#EF4444",
      band: "#0F172A",
      bottom: "#F1F5F9",
      center: "#FFFFFF",
    },
    great: {
      top: "#0284C7",
      accent: "#EF4444",
      band: "#0F172A",
      bottom: "#F1F5F9",
      center: "#38BDF8",
    },
    master: {
      top: "#7E22CE",
      accent: "#EC4899",
      band: "#0F172A",
      bottom: "#F1F5F9",
      center: "#E879F9",
    },
    ultra: {
      top: "#1E293B",
      accent: "#FACC15",
      band: "#0F172A",
      bottom: "#F1F5F9",
      center: "#FDE047",
    },
    safari: {
      top: "#16A34A",
      accent: "#86EFAC",
      band: "#0F172A",
      bottom: "#ECFDF5",
      center: "#4ADE80",
    },
  };

  const c = palette[theme];

  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Top Hemisphere */}
      <path d="M3 16C3 8.82 8.82 3 16 3C23.18 3 29 8.82 29 16H3Z" fill={c.top} />
      {/* Theme Accents */}
      {theme === "great" && (
        <>
          <path d="M6.5 9.5L11 13.5" stroke={c.accent} strokeWidth="2.4" strokeLinecap="round" />
          <path d="M25.5 9.5L21 13.5" stroke={c.accent} strokeWidth="2.4" strokeLinecap="round" />
        </>
      )}
      {theme === "master" && (
        <>
          <circle cx="9.5" cy="9.5" r="2.2" fill={c.accent} />
          <circle cx="22.5" cy="9.5" r="2.2" fill={c.accent} />
        </>
      )}
      {theme === "ultra" && (
        <path
          d="M9 5.2V11.5M23 5.2V11.5"
          stroke={c.accent}
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      )}
      {theme === "safari" && (
        <circle cx="16" cy="8.5" r="2.2" fill={c.accent} />
      )}
      {/* Bottom Hemisphere */}
      <path d="M3 16H29C29 23.18 23.18 29 16 29C8.82 29 3 23.18 3 16Z" fill={c.bottom} />
      {/* Center Band */}
      <rect x="2.5" y="14.2" width="27" height="3.6" fill={c.band} />
      {/* Outer Ring */}
      <circle cx="16" cy="16" r="13" stroke={c.band} strokeWidth="2" />
      {/* Center Button */}
      <circle cx="16" cy="16" r="4.6" fill={c.band} />
      <circle cx="16" cy="16" r="2.7" fill={c.center} />
    </svg>
  );
}
