import { useEffect, type ReactNode } from "react";
import { Printer, X } from "lucide-react";
import { certifications, education, objective, profile, projects, skillGroups } from "@/data/profile";

const EXTERNAL = { target: "_blank", rel: "noreferrer" } as const;

function Sheet({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-4 break-inside-avoid">
      <h2 className="border-b border-[#1a1917] pb-0.5 text-[13.5px] font-bold">{title}</h2>
      <div className="mt-1.5 space-y-1">{children}</div>
    </section>
  );
}

export function ResumeModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="resume-modal fixed inset-0 z-[100]" role="dialog" aria-modal="true" aria-labelledby="resume-title">
      <div className="resume-backdrop absolute inset-0 bg-ink/50 backdrop-blur-sm" onClick={onClose} />

      <div className="resume-scroll absolute inset-0 overflow-y-auto px-4 py-6 sm:px-8 sm:py-10">
        <div className="mx-auto max-w-[820px]">
          <div className="resume-toolbar sticky top-0 z-10 mb-4 flex items-center justify-between gap-3 rounded-full border border-line bg-paper/90 py-2 pl-5 pr-2 shadow-card backdrop-blur-md">
            <span className="eyebrow truncate">
              <span className="sm:hidden">Résumé</span>
              <span className="hidden sm:inline">Résumé · {profile.name}</span>
            </span>
            <div className="flex shrink-0 items-center gap-2">
              <button type="button" onClick={() => window.print()} className="btn btn-primary btn-sm">
                <Printer className="h-4 w-4" /> Save as PDF
              </button>
              <button type="button" onClick={onClose} className="icon-btn" aria-label="Close résumé" autoFocus>
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          <article
            id="resume-title"
            className="resume-sheet rounded-2xl bg-white p-7 text-[13px] leading-[1.55] text-[#1a1917] shadow-modal sm:p-10"
          >
            <header className="text-center">
              <h1 className="text-[22px] font-bold tracking-tight">{profile.name}</h1>
              <p className="mt-1 text-[12px] text-[#3d3b36]">
                {profile.location} |{" "}
                <a className="resume-link" href={profile.phoneHref}>
                  {profile.phoneRaw}
                </a>{" "}
                |{" "}
                <a className="resume-link" href={`mailto:${profile.email}`}>
                  {profile.email}
                </a>
              </p>
              <p className="text-[12px] text-[#3d3b36]">
                GitHub:{" "}
                <a className="resume-link" href={profile.github} {...EXTERNAL}>
                  github.com/{profile.githubHandle}
                </a>{" "}
                | LinkedIn:{" "}
                <a className="resume-link" href={profile.linkedin} {...EXTERNAL}>
                  linkedin.com/in/{profile.linkedinHandle}
                </a>
              </p>
            </header>

            <Sheet title="Objective">
              <p>{objective}</p>
            </Sheet>

            <Sheet title="Education">
              <p className="font-bold">{education.degree}</p>
              <p>
                {education.college}, {education.city} | {education.period}
              </p>
              <p>CGPA: {education.cgpa}</p>
              <p>Relevant coursework: {education.coursework.join(", ")}</p>
            </Sheet>

            <Sheet title="Technical Skills">
              {skillGroups.map((g) => (
                <p key={g.label}>
                  <span className="font-bold">{g.label}:</span> {g.items.join(", ")}
                </p>
              ))}
            </Sheet>

            <Sheet title="Projects">
              {projects.map((p) => (
                <div key={p.id} className="break-inside-avoid">
                  <p>
                    <span className="font-bold">{p.name}</span> | {p.stack.join(", ")} |{" "}
                    <a className="resume-link" href={profile.github} {...EXTERNAL}>
                      github.com/{profile.githubHandle}
                    </a>
                  </p>
                  <ul className="my-1 list-disc space-y-0.5 pl-5">
                    {p.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </Sheet>

            <Sheet title="Certifications">
              <ul className="list-disc space-y-0.5 pl-5">
                {certifications.map((c) => (
                  <li key={c.name}>{c.issuer ? `${c.name} – ${c.issuer}` : c.name}</li>
                ))}
              </ul>
            </Sheet>
          </article>
        </div>
      </div>
    </div>
  );
}
