import { MapPin, Sparkles } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";
import { PokeballIcon } from "@/components/PokeballIcon";

export function AboutSection() {
  const { trainer, achievements } = portfolioConfig;

  return (
    <section id="about" className="py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-[#1F2937] bg-[#131A2A]/80 p-6 sm:p-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 font-mono text-xs font-semibold text-cyan-300">
                <Sparkles className="h-3.5 w-3.5" />
                <span>TRAINER PROFILE</span>
              </div>
              <h2 className="font-display text-xl font-bold tracking-wide text-white sm:text-2xl">
                ABOUT TRAINER
              </h2>
              <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                {trainer.aboutExtended}
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-1 font-mono text-xs text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-cyan-400" />
                  {trainer.location}
                </span>
                <span className="inline-flex items-center gap-1.5 text-emerald-400">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  {trainer.status}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-5">
              {achievements.map((badge) => (
                <div
                  key={badge.title}
                  className="flex items-start gap-3 rounded-xl border border-[#1F2937] bg-[#0B0F19]/80 p-3.5 transition-colors hover:border-cyan-400/40"
                >
                  <PokeballIcon theme={badge.badgeType} className="mt-0.5 h-6 w-6 shrink-0" />
                  <div>
                    <div className="text-sm font-bold text-white">{badge.title}</div>
                    <div className="text-xs text-slate-400">{badge.subtitle}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
