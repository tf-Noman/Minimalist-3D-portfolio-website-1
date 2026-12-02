import { useEffect, useState } from "react";
import { FileText, Menu, X } from "lucide-react";
import { cn } from "@/utils/cn";
import { useActiveSection } from "@/hooks/useActiveSection";
import { profile } from "@/data/profile";
import { LinkedInIcon } from "./icons";

const LINKS = [
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

/* Page order — includes sections without a nav link so the highlight clears on them. */
const IDS = ["top", "work", "about", "skills", "certifications", "contact"] as const;

export function Nav({ onResume }: { onResume: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection(IDS);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 768) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  const solid = scrolled || open;

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-40 bg-ink/25 backdrop-blur-[2px] md:hidden"
          onClick={() => setOpen(false)}
          aria-hidden="true"
        />
      )}
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color] duration-300",
          solid ? "border-line bg-paper/90 backdrop-blur-md" : "border-transparent bg-transparent"
        )}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8">
          <a href="#top" onClick={() => setOpen(false)} className="group flex items-center gap-3" aria-label="Back to top">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-ink font-display text-[19px] italic leading-none text-paper transition-colors duration-200 group-hover:bg-accent">
              N
            </span>
            <span className="text-[15px] font-medium tracking-tight">{profile.shortName}</span>
          </a>

          <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
            {LINKS.map((l) => {
              const isActive = active === l.id;
              return (
                <a
                  key={l.id}
                  href={`#${l.id}`}
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    "relative rounded-full px-3.5 py-2 text-sm transition-colors duration-200",
                    isActive ? "text-ink" : "text-ink-3 hover:text-ink"
                  )}
                >
                  {l.label}
                  <span
                    className={cn(
                      "absolute bottom-0 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-accent transition-opacity duration-200",
                      isActive ? "opacity-100" : "opacity-0"
                    )}
                  />
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            {/* LinkedIn stays one click away from anywhere on the page (desktop header). */}
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              className="icon-btn hidden md:inline-flex"
            >
              <LinkedInIcon className="h-[17px] w-[17px]" />
            </a>
            <button type="button" onClick={onResume} className="btn btn-primary btn-sm">
              <FileText className="h-4 w-4" />
              <span className="hidden sm:inline">Résumé</span>
              <span className="sm:hidden">CV</span>
            </button>
            <button
              type="button"
              className="icon-btn md:hidden"
              onClick={() => setOpen((o) => !o)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {open && (
          <div className="border-t border-line bg-paper md:hidden">
            <nav className="mx-auto flex max-w-6xl flex-col px-5 py-3" aria-label="Mobile">
              {LINKS.map((l) => (
                <a
                  key={l.id}
                  href={`#${l.id}`}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "flex items-center justify-between rounded-lg px-3 py-3 text-[15px] transition-colors",
                    active === l.id ? "bg-paper-2 text-ink" : "text-ink-2 hover:bg-paper-2"
                  )}
                >
                  {l.label}
                  <span className="font-mono text-[12px] text-ink-3">0{LINKS.findIndex((x) => x.id === l.id) + 1}</span>
                </a>
              ))}
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                onClick={() => setOpen(false)}
                className="flex items-center justify-between rounded-lg px-3 py-3 text-[15px] text-ink-2 transition-colors hover:bg-paper-2"
              >
                LinkedIn
                <LinkedInIcon className="h-4 w-4" />
              </a>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
