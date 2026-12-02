import { ArrowDown, Mail } from "lucide-react";
import { heroSummary, profile } from "@/data/profile";
import { Scene3D } from "./Scene3D";
import { GitHubIcon, LinkedInIcon } from "./icons";
import { Reveal } from "./ui";

export function Hero() {
  return (
    <section id="top" className="relative pt-28 pb-12 md:pt-36 md:pb-16">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-6">
            <Reveal>
              <div className="inline-flex items-center gap-2.5 rounded-full border border-line bg-white/40 px-3.5 py-1.5 font-mono text-[12px] tracking-wide text-ink-2">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                </span>
                <span>
                  <span className="sm:hidden">Open to internships</span>
                  <span className="hidden sm:inline">{profile.availability}</span>
                  {" · Class of "}
                  {profile.graduationYear}
                </span>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <h1 className="mt-6 font-display text-[54px] leading-[0.96] tracking-[-0.02em] text-ink sm:text-[76px] lg:text-[88px]">
                Noman Nisar
                <br />
                Sheikh
              </h1>
            </Reveal>

            <Reveal delay={160}>
              <p className="mt-6 max-w-[50ch] text-[17px] leading-[1.6] text-ink-2 md:text-[19px]">{heroSummary}</p>
            </Reveal>

            <Reveal delay={240}>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a href="#work" className="btn btn-primary">
                  See projects <ArrowDown className="h-4 w-4" />
                </a>
                <a href={`mailto:${profile.email}`} className="btn btn-secondary">
                  <Mail className="h-4 w-4" /> Email me
                </a>
                {/* Profile links wrap together, so LinkedIn always sits beside GitHub. */}
                <div className="flex items-center gap-2">
                  <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn btn-secondary">
                    <LinkedInIcon className="h-[17px] w-[17px]" />
                    LinkedIn
                  </a>
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub profile"
                    className="icon-btn"
                  >
                    <GitHubIcon className="h-[18px] w-[18px]" />
                  </a>
                </div>
              </div>
            </Reveal>

            <Reveal delay={320}>
              <div className="mt-10 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[12px] uppercase tracking-[0.14em] text-ink-3">
                <span>{profile.city}</span>
                <span>Open to relocate</span>
                <span>B.Tech CSE · Cyber Security</span>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <Scene3D />
          </div>
        </div>
      </div>
    </section>
  );
}
