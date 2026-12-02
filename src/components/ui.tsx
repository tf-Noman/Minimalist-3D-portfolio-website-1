import { useEffect, useRef, type MouseEvent, type ReactNode } from "react";
import { cn } from "@/utils/cn";

/* ---------- Reveal on scroll ---------- */
export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      el.classList.add("is-in");
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            el.classList.add("is-in");
            io.disconnect();
          }
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -6% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={cn("reveal", className)} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

/* ---------- Section heading ---------- */
export function SectionHead({
  index,
  total = "05",
  label,
  title,
  sub,
  className,
}: {
  index: string;
  total?: string;
  label: string;
  title: string;
  sub?: string;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-4", className)}>
      <div className="eyebrow flex items-center gap-3">
        <span>
          <span className="text-accent">{index}</span> / {total}
        </span>
        <span className="h-px w-6 bg-line" aria-hidden />
        <span>{label}</span>
      </div>
      <h2 className="font-display text-[40px] leading-[1] tracking-[-0.01em] text-ink sm:text-[52px]">{title}</h2>
      {sub && <p className="max-w-[56ch] text-[15px] leading-[1.6] text-ink-2 md:text-base">{sub}</p>}
    </div>
  );
}

/* ---------- Chip ---------- */
export function Chip({ children, small = false }: { children: ReactNode; small?: boolean }) {
  return <span className={cn("chip", small && "chip-sm")}>{children}</span>;
}

/* ---------- 3D tilt card ---------- */
export function TiltCard({
  children,
  className,
  max = 6,
}: {
  children: ReactNode;
  className?: string;
  max?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(1000px) rotateX(${(-py * max).toFixed(2)}deg) rotateY(${(px * max).toFixed(2)}deg) translateY(-4px)`;
  };

  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)";
  };

  return (
    <div ref={ref} onMouseMove={onMove} onMouseLeave={onLeave} className={cn("tilt", className)}>
      {children}
    </div>
  );
}
