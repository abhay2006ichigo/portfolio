import { Award, ExternalLink, FileText } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";
import { PokeballIcon } from "@/components/PokeballIcon";

export function BadgesSection() {
  const { certificates } = portfolioConfig;

  return (
    <section id="badges" className="py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-[#1F2937] bg-[#131A2A]/70 p-6 sm:p-7">
          <div className="mb-6 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-amber-400/30 bg-amber-400/10">
                <Award className="h-4.5 w-4.5 text-amber-300" />
              </div>
              <div>
                <h2 className="font-display text-lg font-bold tracking-wider text-white uppercase sm:text-xl">
                  BADGES
                </h2>
                <p className="font-mono text-xs text-slate-400">Certificates & credentials</p>
              </div>
            </div>
            <span className="hidden font-mono text-xs text-slate-400 sm:inline">
              Verified achievements
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {certificates.map((cert) => (
              <div
                key={cert.id}
                className="group rounded-xl border border-[#1F2937] bg-[#0B0F19]/90 p-4 transition-all duration-300 hover:-translate-y-1 hover:border-amber-400/30"
              >
                <div className="flex items-start gap-3">
                  <PokeballIcon theme={cert.badgeType} className="mt-0.5 h-7 w-7 shrink-0" />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-sm font-bold text-white leading-snug">{cert.title}</h3>
                      <div className="flex shrink-0 items-center gap-2">
                        {cert.documentUrl ? (
                          <a
                            href={cert.documentUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-slate-400 transition-colors hover:text-amber-300"
                            aria-label={`View ${cert.title} PDF`}
                          >
                            <FileText className="h-4 w-4" />
                          </a>
                        ) : null}
                        {cert.credentialUrl ? (
                        <a
                          href={cert.credentialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="shrink-0 text-slate-400 transition-colors hover:text-cyan-300"
                          aria-label={`Open ${cert.title} credential`}
                        >
                          <ExternalLink className="h-4 w-4" />
                        </a>
                        ) : null}
                      </div>
                    </div>
                    <p className="mt-1 text-xs text-slate-400">{cert.issuer}</p>
                    <div className="mt-3 inline-flex rounded-full border border-[#1F2937] bg-[#131A2A] px-2 py-1 font-mono text-[10px] text-slate-300">
                      {cert.date}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
