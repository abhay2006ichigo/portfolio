import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Orbitron, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const orbitron = Orbitron({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["600", "700", "800", "900"],
});

const jakartaSans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Abhay Vishwakrama | RetroSec.io — Cybersecurity Student & Player 1",
  description:
    "Dark-mode Retro Game & RPG HUD portfolio for a Cybersecurity student featuring Cybersecurity, Machine Learning, and live GitHub & LeetCode Battle Records.",
  icons: {
    icon: [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${orbitron.variable} ${jakartaSans.variable} ${jetbrainsMono.variable} dark scroll-smooth`}
    >
      <body className="min-h-screen bg-[#0B0F19] text-slate-100 font-sans antialiased selection:bg-cyan-400/30 selection:text-cyan-200 overflow-x-hidden">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
