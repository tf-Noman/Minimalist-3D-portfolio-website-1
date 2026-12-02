import { ArrowUp } from "lucide-react";
import { profile } from "@/data/profile";
import { GitHubIcon, LinkedInIcon } from "./icons";

export function Footer() {
  return (
    <footer className="border-t border-line py-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 md:flex-row md:items-center md:justify-between md:px-8">
        <div className="flex items-center justify-between gap-4">
          <p className="font-mono text-[12px] text-ink-3">
            © {new Date().getFullYear()} {profile.name}
          </p>
          <div className="flex items-center gap-2">
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              className="icon-btn h-9 w-9"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              className="icon-btn h-9 w-9"
            >
              <GitHubIcon className="h-[17px] w-[17px]" />
            </a>
          </div>
        </div>
        <p className="font-mono text-[12px] text-ink-3">Designed &amp; built with React, TypeScript and Three.js</p>
        <a href="#top" className="icon-btn h-9 w-9" aria-label="Back to top">
          <ArrowUp className="h-4 w-4" />
        </a>
      </div>
    </footer>
  );
}
