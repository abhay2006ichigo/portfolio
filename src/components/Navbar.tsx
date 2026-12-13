"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";
import { PokeballIcon } from "@/components/PokeballIcon";

interface NavbarProps {
  onOpenBattleModal: () => void;
}

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About Trainer", href: "#about" },
  { label: "Technical Skills", href: "#skills" },
  { label: "Badges", href: "#badges" },
  { label: "Quest Log (Projects)", href: "#quests" },
  { label: "Battle Record (Stats)", href: "#battle-record" },
];

export function Navbar({ onOpenBattleModal }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#1F2937]/80 bg-[#0B0F19]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <a href="#home" className="group flex items-center gap-2.5">
          <span className="group-hover:animate-pokemon-catch transition-transform duration-300 group-hover:rotate-45">
            <PokeballIcon theme="standard" className="h-6 w-6" />
          </span>
          <span className="font-mono text-base font-bold tracking-tight text-white sm:text-lg">
            {portfolioConfig.brand.logoText}
          </span>
        </a>

        {/* Center Navigation Links (Desktop) */}
        <nav className="hidden items-center gap-6 lg:flex">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-xs font-medium tracking-wide text-slate-300 transition-colors hover:text-cyan-300 xl:text-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right CTA + Mobile Menu Toggle */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenBattleModal}
            className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-slate-950 shadow-[0_0_20px_rgba(255,255,255,0.2)] transition-all hover:-translate-y-0.5 hover:bg-cyan-50 hover:shadow-[0_0_24px_rgba(56,189,248,0.45)] sm:text-sm cursor-pointer"
          >
            <PokeballIcon theme="standard" className="h-4 w-4" />
            <span>{portfolioConfig.brand.ctaLabel}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-lg border border-[#1F2937] bg-[#131A2A] p-2 text-slate-300 hover:text-white lg:hidden cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#1F2937] bg-[#0B0F19]/95 px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-3">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-300 transition-colors hover:bg-[#131A2A] hover:text-cyan-300"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
