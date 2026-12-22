"use client";

import React, { useState } from "react";
import { Gamepad2, Heart, Menu, X } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";

interface NavbarProps {
  onOpenBattleModal: () => void;
  level?: number;
  score?: number;
}

const navLinks = [
  { label: "ABOUT", href: "#about" },
  { label: "WORK", href: "#projects" },
  { label: "SKILLS", href: "#skills" },
  { label: "STATS", href: "#battle-record" },
  { label: "BADGES", href: "#badges" },
];

export function Navbar({ onOpenBattleModal, level }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { trainer } = portfolioConfig;
  const displayLevel = level ?? trainer.level;

  return (
    <header className="sticky top-0 z-40 border-b border-[#262930] bg-[#0B0C0E]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        {/* Left: White Gamepad + Stacked Name */}
        <a href="#home" className="group flex items-center gap-3">
          <Gamepad2 className="h-6 w-6 text-white transition-transform duration-200 group-hover:scale-105" />
          <div className="flex flex-col font-mono text-xs font-bold leading-tight tracking-wider text-white uppercase">
            <span>{trainer.firstName}</span>
            <span>{trainer.lastName}</span>
          </div>
        </a>

        {/* Center: Pipe-Separated Uppercase Links */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {navLinks.map((link, idx) => (
            <React.Fragment key={link.href}>
              {idx > 0 && <span className="px-2 text-zinc-700">|</span>}
              <a
                href={link.href}
                className="px-2 py-1 font-mono text-xs font-medium tracking-widest text-zinc-400 transition-colors hover:text-white"
              >
                {link.label}
              </a>
            </React.Fragment>
          ))}
          <span className="px-2 text-zinc-700">|</span>
          <button
            type="button"
            onClick={onOpenBattleModal}
            className="cursor-pointer px-2 py-1 font-mono text-xs font-medium tracking-widest text-zinc-400 transition-colors hover:text-[#FF3B30]"
          >
            CONTACT
          </button>
        </nav>

        {/* Right: P1 / LEVEL XX ♥♥♥ Pill */}
        <div className="flex items-center gap-2.5">
          <div className="hidden items-center gap-3 rounded border border-[#262930] bg-[#111318] px-3.5 py-1.5 font-mono text-xs sm:flex">
            <span className="text-zinc-300">
              <span className="font-bold text-[#FF3B30]">P1</span> / LEVEL {displayLevel}
            </span>
            <span className="flex items-center gap-1 text-[#FF3B30]" aria-label="3 lives">
              <Heart className="h-3.5 w-3.5 fill-[#FF3B30]" />
              <Heart className="h-3.5 w-3.5 fill-[#FF3B30]" />
              <Heart className="h-3.5 w-3.5 fill-[#FF3B30]" />
            </span>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="retro-btn-secondary rounded p-2 lg:hidden cursor-pointer"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="border-t border-[#262930] bg-[#0B0C0E] px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded border border-[#262930] bg-[#111318] px-3 py-2 font-mono text-xs font-semibold tracking-wider text-zinc-300 hover:border-[#FF3B30] hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenBattleModal();
              }}
              className="retro-btn-primary mt-1 cursor-pointer rounded px-4 py-2.5 text-center font-mono text-xs font-bold uppercase"
            >
              [ CONTACT ]
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
