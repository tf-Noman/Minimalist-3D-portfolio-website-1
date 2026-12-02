import { skillGroups } from "@/data/profile";
import { Chip, Reveal, SectionHead } from "./ui";

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-16 border-t border-line py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal>
          <SectionHead
            index="03"
            label="Skills"
            title="Hands-on toolkit"
            sub="Languages, frameworks and workflows I use to ship — from Python and React to n8n automation and AI-assisted development."
          />
        </Reveal>

        <div className="mt-12 border-t border-line">
          {skillGroups.map((g, i) => (
            <Reveal key={g.label} delay={i * 40}>
              <div className="grid gap-3 border-b border-line py-5 md:grid-cols-[260px_1fr] md:gap-8 md:py-6">
                <div className="eyebrow flex flex-wrap items-baseline gap-x-2 md:pt-1.5">
                  <span className="text-ink-2">{g.label}</span>
                  {g.note && <span className="normal-case tracking-normal">({g.note})</span>}
                </div>
                <div className="flex flex-wrap gap-2">
                  {g.items.map((s) => (
                    <Chip key={s}>{s}</Chip>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
