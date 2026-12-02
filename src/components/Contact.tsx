import { useState } from "react";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { profile } from "@/data/profile";
import { Reveal, SectionHead } from "./ui";

function Row({
  label,
  value,
  href,
  external = false,
}: {
  label: string;
  value: string;
  href?: string;
  external?: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-4 py-4">
      <dt className="eyebrow shrink-0">{label}</dt>
      <dd className="min-w-0 break-all text-right text-[15px] font-medium">
        {href ? (
          <a
            href={href}
            {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
            className="link-underline inline-flex items-center gap-1"
          >
            {value}
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-ink-3" />
          </a>
        ) : (
          value
        )}
      </dd>
    </div>
  );
}

export function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = profile.email;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
      } catch {
        /* ignore */
      }
      ta.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section id="contact" className="scroll-mt-16 border-t border-line py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <SectionHead index="05" label="Contact" title="Get in touch" />
              <p className="mt-8 font-display text-[44px] leading-[1.02] tracking-[-0.02em] sm:text-[60px] lg:text-[72px]">
                Let's build something <em className="italic text-accent">secure</em>.
              </p>
              <p className="mt-6 max-w-[48ch] text-[17px] leading-[1.65] text-ink-2">
                I'm looking for a software internship where I can ship real features and think about security from
                day one. Based in Nagpur, open to relocating anywhere in India.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a href={`mailto:${profile.email}`} className="btn btn-primary">
                  <Mail className="h-4 w-4" /> Email me
                </a>
                <button type="button" onClick={copyEmail} className="btn btn-secondary" aria-live="polite">
                  {copied ? <Check className="h-4 w-4 text-success" /> : <Copy className="h-4 w-4" />}
                  {copied ? "Copied" : "Copy email"}
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 lg:pt-16">
              <dl className="divide-y divide-line border-y border-line">
                <Row label="Email" value={profile.email} href={`mailto:${profile.email}`} />
                <Row label="Phone" value={profile.phone} href={profile.phoneHref} />
                <Row label="GitHub" value={`@${profile.githubHandle}`} href={profile.github} external />
                <Row label="LinkedIn" value={profile.linkedinHandle} href={profile.linkedin} external />
                <Row label="Location" value={profile.location} />
              </dl>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
