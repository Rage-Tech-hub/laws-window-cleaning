import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import type { Status } from "../data/facts";

/* ---------------- fact label context ---------------- */

export const LabelCtx = createContext<{ on: boolean; toggle: () => void }>({ on: true, toggle: () => {} });
export const useLabels = () => useContext(LabelCtx);

const statusStyles: Record<Status, { text: string; cls: string }> = {
  verified: {
    text: "VERIFIED",
    cls: "border-lime-signal/60 text-lime-signal bg-lime-signal/10",
  },
  inferred: {
    text: "INFERRED",
    cls: "border-amber-signal/60 text-amber-signal bg-amber-signal/10",
  },
  placeholder: {
    text: "PLACEHOLDER",
    cls: "border-brick-400/70 text-brick-400 bg-brick-500/12",
  },
};

export function Tag({
  status,
  source,
  note,
  children,
  className = "",
}: {
  status: Status;
  source?: string;
  note?: string;
  children?: ReactNode;
  className?: string;
}) {
  const { on } = useLabels();
  if (!on) return null;
  const s = statusStyles[status];
  const title = [note, source ? `Source: ${source}` : null].filter(Boolean).join("\n\n");
  return (
    <span
      title={title || undefined}
      className={`inline-flex max-w-full items-center gap-1 rounded-sm border px-1.5 py-[2px] font-mono text-[9px] leading-tight tracking-[0.14em] uppercase ${s.cls} ${className}`}
    >
      <span className="h-1 w-1 shrink-0 rounded-full bg-current" />
      {children ?? s.text}
    </span>
  );
}

/* ---------------- scroll reveal ---------------- */

export function Reveal({
  children,
  delay = 0,
  className = "",
  as: Tag2 = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li" | "section" | "article" | "header" | "tr";
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setSeen(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setSeen(true);
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const Comp = Tag2 as React.ElementType;
  return (
    <Comp
      ref={ref as never}
      className={`reveal ${seen ? "in" : ""} ${className}`}
      style={{ "--d": `${delay}ms` } as React.CSSProperties}
    >
      {children}
    </Comp>
  );
}

export function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const set = () => setReduced(mq.matches);
    set();
    mq.addEventListener("change", set);
    return () => mq.removeEventListener("change", set);
  }, []);
  return reduced;
}

/* ---------------- section heading ---------------- */

export function SectionHead({
  kicker,
  title,
  intro,
  dark = false,
  align = "left",
}: {
  kicker: string;
  title: ReactNode;
  intro?: ReactNode;
  dark?: boolean;
  align?: "left" | "center";
}) {
  return (
    <div className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      <Reveal>
        <div
          className={`mb-4 inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.3em] uppercase ${
            dark ? "text-aqua-300" : "text-brick-500"
          }`}
        >
          <span className={`h-px w-8 ${dark ? "bg-aqua-400/60" : "bg-brick-500/50"}`} />
          {kicker}
        </div>
      </Reveal>
      <Reveal delay={70}>
        <h2
          className={`font-display text-[clamp(1.9rem,5vw,3.4rem)] leading-[1.02] font-extrabold tracking-[-0.025em] ${
            dark ? "text-paper" : "text-ink-950"
          }`}
        >
          {title}
        </h2>
      </Reveal>
      {intro && (
        <Reveal delay={140}>
          <p className={`mt-5 text-[1.02rem] leading-relaxed ${dark ? "text-mist" : "text-ink-800/85"}`}>{intro}</p>
        </Reveal>
      )}
    </div>
  );
}

/* ---------------- custom icons ---------------- */

type IconProps = { className?: string };
const base = "none";

export const Icon = {
  squeegee: ({ className = "h-6 w-6" }: IconProps) => (
    <svg viewBox="0 0 24 24" fill={base} stroke="currentColor" strokeWidth="1.5" className={className} aria-hidden="true">
      <path d="M3 4.5h13.5a1.5 1.5 0 0 1 1.5 1.5v1.2a1.5 1.5 0 0 1-1.5 1.5H3z" strokeLinejoin="round" />
      <path d="M9.8 8.7v3.1" />
      <path d="M8.2 11.8h3.2l.6 8.2H7.6z" strokeLinejoin="round" />
      <path d="M19.5 12.5c.9 1.3 1.4 2.2 1.4 2.9a1.5 1.5 0 0 1-3 0c0-.7.6-1.6 1.6-2.9z" />
    </svg>
  ),
  pole: ({ className = "h-6 w-6" }: IconProps) => (
    <svg viewBox="0 0 24 24" fill={base} stroke="currentColor" strokeWidth="1.5" className={className} aria-hidden="true">
      <path d="M4 20.5 15.5 9" strokeLinecap="round" />
      <path d="M7.5 17 6 15.5M11 13.5 9.5 12M14.5 10 13 8.5" strokeLinecap="round" />
      <path d="M14.6 4.6h5.2v3.6h-5.2z" strokeLinejoin="round" />
      <path d="M17.2 8.2v1.6" />
    </svg>
  ),
  gutter: ({ className = "h-6 w-6" }: IconProps) => (
    <svg viewBox="0 0 24 24" fill={base} stroke="currentColor" strokeWidth="1.5" className={className} aria-hidden="true">
      <path d="M2.5 8.5h19v3.2a2 2 0 0 1-2 2h-15a2 2 0 0 1-2-2z" strokeLinejoin="round" />
      <path d="M16.5 13.7v6.8" strokeLinecap="round" />
      <path d="M13.5 20.5h6" strokeLinecap="round" />
      <path d="M6 8.5 12 3l6 5.5" strokeLinejoin="round" />
    </svg>
  ),
  person: ({ className = "h-6 w-6" }: IconProps) => (
    <svg viewBox="0 0 24 24" fill={base} stroke="currentColor" strokeWidth="1.5" className={className} aria-hidden="true">
      <circle cx="12" cy="7.5" r="3.4" />
      <path d="M4.6 20.5c.6-4.1 3.7-6.3 7.4-6.3s6.8 2.2 7.4 6.3" strokeLinecap="round" />
    </svg>
  ),
  tag: ({ className = "h-6 w-6" }: IconProps) => (
    <svg viewBox="0 0 24 24" fill={base} stroke="currentColor" strokeWidth="1.5" className={className} aria-hidden="true">
      <path d="M11 3H4.5A1.5 1.5 0 0 0 3 4.5V11l9.6 9.6a1.5 1.5 0 0 0 2.1 0l6-6a1.5 1.5 0 0 0 0-2.1z" strokeLinejoin="round" />
      <circle cx="7.6" cy="7.6" r="1.5" />
    </svg>
  ),
  sash: ({ className = "h-6 w-6" }: IconProps) => (
    <svg viewBox="0 0 24 24" fill={base} stroke="currentColor" strokeWidth="1.5" className={className} aria-hidden="true">
      <rect x="4" y="3" width="16" height="18" rx="1" />
      <path d="M4 12h16M12 3v18" />
      <path d="M9.5 12.9h1.2M13.3 11.1h1.2" strokeLinecap="round" />
    </svg>
  ),
  bell: ({ className = "h-6 w-6" }: IconProps) => (
    <svg viewBox="0 0 24 24" fill={base} stroke="currentColor" strokeWidth="1.5" className={className} aria-hidden="true">
      <path d="M6 9.5a6 6 0 0 1 12 0c0 4 1.3 5.4 2 6.2H4c.7-.8 2-2.2 2-6.2z" strokeLinejoin="round" />
      <path d="M10 19a2.2 2.2 0 0 0 4 0" strokeLinecap="round" />
    </svg>
  ),
  clock: ({ className = "h-6 w-6" }: IconProps) => (
    <svg viewBox="0 0 24 24" fill={base} stroke="currentColor" strokeWidth="1.5" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="8.6" />
      <path d="M12 7.2V12l3.2 2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  phone: ({ className = "h-5 w-5" }: IconProps) => (
    <svg viewBox="0 0 24 24" fill={base} stroke="currentColor" strokeWidth="1.6" className={className} aria-hidden="true">
      <path
        d="M6.3 3.5h3l1.5 3.8-2 1.4a12.3 12.3 0 0 0 5.9 5.9l1.4-2 3.8 1.5v3a1.9 1.9 0 0 1-2.1 1.9C10.2 18.4 5.2 13.4 4.4 5.6A1.9 1.9 0 0 1 6.3 3.5z"
        strokeLinejoin="round"
      />
    </svg>
  ),
  message: ({ className = "h-5 w-5" }: IconProps) => (
    <svg viewBox="0 0 24 24" fill={base} stroke="currentColor" strokeWidth="1.6" className={className} aria-hidden="true">
      <path d="M4 5.5h16v10.2H9.2L4.8 19v-3.3H4z" strokeLinejoin="round" />
      <path d="M8 9.4h8M8 12.2h5" strokeLinecap="round" />
    </svg>
  ),
  check: ({ className = "h-5 w-5" }: IconProps) => (
    <svg viewBox="0 0 24 24" fill={base} stroke="currentColor" strokeWidth="2" className={className} aria-hidden="true">
      <path d="m4.8 12.6 4.6 4.6L19.4 7.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  arrow: ({ className = "h-5 w-5" }: IconProps) => (
    <svg viewBox="0 0 24 24" fill={base} stroke="currentColor" strokeWidth="1.7" className={className} aria-hidden="true">
      <path d="M4.5 12h15M13.5 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  drop: ({ className = "h-5 w-5" }: IconProps) => (
    <svg viewBox="0 0 24 24" fill={base} stroke="currentColor" strokeWidth="1.5" className={className} aria-hidden="true">
      <path d="M12 3.2c3.4 4.3 5.4 7.2 5.4 9.4a5.4 5.4 0 1 1-10.8 0c0-2.2 2-5.1 5.4-9.4z" strokeLinejoin="round" />
    </svg>
  ),
  pin: ({ className = "h-5 w-5" }: IconProps) => (
    <svg viewBox="0 0 24 24" fill={base} stroke="currentColor" strokeWidth="1.5" className={className} aria-hidden="true">
      <path d="M12 21.2s6.6-6 6.6-11a6.6 6.6 0 1 0-13.2 0c0 5 6.6 11 6.6 11z" strokeLinejoin="round" />
      <circle cx="12" cy="10.1" r="2.4" />
    </svg>
  ),
  shield: ({ className = "h-5 w-5" }: IconProps) => (
    <svg viewBox="0 0 24 24" fill={base} stroke="currentColor" strokeWidth="1.5" className={className} aria-hidden="true">
      <path d="M12 2.8 4.6 5.9v5.6c0 4.6 3.1 8.3 7.4 9.7 4.3-1.4 7.4-5.1 7.4-9.7V5.9z" strokeLinejoin="round" />
      <path d="m8.7 12 2.3 2.3 4.4-4.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  doc: ({ className = "h-5 w-5" }: IconProps) => (
    <svg viewBox="0 0 24 24" fill={base} stroke="currentColor" strokeWidth="1.5" className={className} aria-hidden="true">
      <path d="M6 2.8h7.4L19 8.4v12.8H6z" strokeLinejoin="round" />
      <path d="M13.2 3v5.6H19M9 13h7M9 16.6h5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  flask: ({ className = "h-5 w-5" }: IconProps) => (
    <svg viewBox="0 0 24 24" fill={base} stroke="currentColor" strokeWidth="1.5" className={className} aria-hidden="true">
      <path d="M9.6 3v6.2L4.8 18a2 2 0 0 0 1.7 3h11a2 2 0 0 0 1.7-3l-4.8-8.8V3" strokeLinejoin="round" />
      <path d="M8.6 3h6.8M7.4 14.6h9.2" strokeLinecap="round" />
    </svg>
  ),
  chart: ({ className = "h-5 w-5" }: IconProps) => (
    <svg viewBox="0 0 24 24" fill={base} stroke="currentColor" strokeWidth="1.5" className={className} aria-hidden="true">
      <path d="M4 20.2h16" strokeLinecap="round" />
      <path d="M6.6 20V12M11 20V5.4M15.4 20v-5.6M19.8 20V8.8" strokeLinecap="round" />
    </svg>
  ),
  warn: ({ className = "h-5 w-5" }: IconProps) => (
    <svg viewBox="0 0 24 24" fill={base} stroke="currentColor" strokeWidth="1.6" className={className} aria-hidden="true">
      <path d="M12 3.6 21 19.6H3z" strokeLinejoin="round" />
      <path d="M12 9.6v4.2M12 16.8h.01" strokeLinecap="round" />
    </svg>
  ),
} as const;

export type IconName = keyof typeof Icon;