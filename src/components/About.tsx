import { GraduationCap, MapPin } from "lucide-react";
import { aboutLead, education, facts, objective } from "@/data/profile";
import { Chip, Reveal, SectionHead } from "./ui";

export function About() {
  return (
    <section id="about" className="scroll-mt-16 border-t border-line py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <Reveal>
              <SectionHead index="02" label="About" title="Security-minded. Product-focused." />
            </Reveal>
          </div>

          <div className="lg:col-span-8">
            <Reveal delay={80}>
              <p className="font-display text-[28px] leading-[1.25] text-ink md:text-[36px]">{aboutLead}</p>
              <p className="mt-6 max-w-[66ch] text-[16px] leading-[1.7] text-ink-2">{objective}</p>
            </Reveal>

            <Reveal delay={160}>
              <div className="mt-10 grid gap-5 sm:grid-cols-2">
                <div className="rounded-2xl border border-line bg-white/40 p-5 shadow-card">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-ink text-paper">
                      <GraduationCap className="h-5 w-5" />
                    </span>
                    <span className="eyebrow">Education</span>
                  </div>
                  <p className="mt-4 text-[15px] font-medium leading-snug">{education.degree}</p>
                  <p className="mt-1.5 text-[14px] leading-[1.5] text-ink-2">
                    {education.college}, {education.city}
                  </p>
                  <p className="mt-1.5 font-mono text-[12px] tracking-wide text-ink-3">
                    {education.period} · CGPA {education.cgpa}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {education.coursework.map((c) => (
                      <Chip key={c} small>
                        {c}
                      </Chip>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl border border-line bg-white/40 p-5 shadow-card">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-ink text-paper">
                      <MapPin className="h-5 w-5" />
                    </span>
                    <span className="eyebrow">Quick facts</span>
                  </div>
                  <dl className="mt-3 divide-y divide-line">
                    {facts.map((f) => (
                      <div key={f.label} className="flex items-baseline justify-between gap-4 py-2.5 text-[14px]">
                        <dt className="shrink-0 text-ink-3">{f.label}</dt>
                        <dd className="text-right font-medium">{f.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
