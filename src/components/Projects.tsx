import { ArrowUpRight } from "lucide-react";
import { profile, projects, type Project } from "@/data/profile";
import { Chip, Reveal, SectionHead, TiltCard } from "./ui";

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [summary, ...rest] = project.points;
  return (
    <a
      href={project.repo}
      target="_blank"
      rel="noreferrer"
      className="group block rounded-2xl"
      aria-label={`${project.name} — view on GitHub`}
    >
      <TiltCard className="overflow-hidden rounded-2xl border border-line bg-white/40 shadow-card">
        <div className="relative aspect-[16/10] overflow-hidden bg-paper-2">
          <img
            src={project.cover}
            alt={`${project.name} illustration`}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.04]"
          />
          <span className="absolute left-4 top-4 rounded-full bg-paper/90 px-2.5 py-1 font-mono text-[11px] tracking-[0.12em] text-ink-2">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="absolute right-4 top-4 rounded-full bg-ink/85 px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-paper">
            {project.kind}
          </span>
        </div>

        <div className="p-6">
          <div className="flex flex-wrap gap-1.5">
            {project.stack.map((s) => (
              <Chip key={s} small>
                {s}
              </Chip>
            ))}
          </div>
          <h3 className="mt-4 text-[22px] font-medium leading-tight tracking-tight">{project.name}</h3>
          <p className="mt-2 text-[15px] leading-[1.6] text-ink-2">{summary}</p>
          {rest.length > 0 && (
            <ul className="mt-3 space-y-1.5">
              {rest.map((p) => (
                <li key={p} className="flex gap-2.5 text-[14px] leading-[1.55] text-ink-2">
                  <span className="mt-[10px] h-px w-3 shrink-0 bg-accent" aria-hidden />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          )}

          <div className="mt-6 flex items-center justify-between border-t border-line pt-4 text-sm">
            <span className="inline-flex items-center gap-1 font-medium">
              View on GitHub
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-3">
              github.com/{profile.githubHandle}
            </span>
          </div>
        </div>
      </TiltCard>
    </a>
  );
}

export function Projects() {
  return (
    <section id="work" className="scroll-mt-16 border-t border-line py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal>
          <SectionHead
            index="01"
            label="Work"
            title="Selected projects"
            sub="Four projects that span AI-assisted fraud detection and full-stack web — each one shipped, deployed or live."
          />
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {projects.map((p, i) => (
            <Reveal key={p.id} delay={(i % 2) * 90}>
              <ProjectCard project={p} index={i} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
