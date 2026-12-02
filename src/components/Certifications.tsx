import { ArrowUpRight, Award } from "lucide-react";
import { certifications } from "@/data/profile";
import { Reveal, SectionHead } from "./ui";

export function Certifications({ onResume }: { onResume: () => void }) {
  return (
    <section id="certifications" className="scroll-mt-16 border-t border-line py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHead index="04" label="Certifications" title="Credentials" />
            <button
              type="button"
              onClick={onResume}
              className="link-underline inline-flex items-center gap-1 text-[15px] font-medium"
            >
              View full résumé <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {certifications.map((c, i) => (
            <Reveal key={c.name} delay={i * 90}>
              <div className="flex items-center gap-4 rounded-2xl border border-line bg-white/40 p-5 shadow-card transition-colors duration-200 hover:border-ink/40">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-ink text-paper">
                  <Award className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-[16px] font-medium leading-snug">{c.name}</p>
                  <p className="mt-0.5 text-[14px] text-ink-3">
                    {c.issuer ? `${c.issuer} · ` : ""}
                    {c.area}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
