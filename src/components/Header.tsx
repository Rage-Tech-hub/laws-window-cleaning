import { useEffect, useState } from "react";
import { business } from "../data/facts";
import { Icon, useLabels } from "./primitives";
import { track } from "../lib/track";

const NAV = [
  { id: "clean", label: "What we clean" },
  { id: "standard", label: "The standard" },
  { id: "reviews", label: "Reviews" },
  { id: "how", label: "How it works" },
  { id: "coverage", label: "Coverage" },
  { id: "faq", label: "FAQ" },
];

export function LogoMark({ size = 40 }: { size?: number }) {
  const { on } = useLabels();
  return (
    <span className="relative inline-flex shrink-0" title={on ? "PLACEHOLDER — no logo file was found on Nextdoor or Instagram. Drop the real file in here." : undefined}>
      <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" className="block">
        <defs>
          <linearGradient id="lg1" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#2fd6c6" />
            <stop offset="55%" stopColor="#16b8ab" />
            <stop offset="100%" stopColor="#1a627a" />
          </linearGradient>
        </defs>
        <rect x="1.5" y="1.5" width="45" height="45" rx="9" fill="url(#lg1)" />
        <rect
          x="1.5"
          y="1.5"
          width="45"
          height="45"
          rx="9"
          fill="none"
          stroke={on ? "#e07a5f" : "rgba(4,24,31,0.25)"}
          strokeWidth={on ? "1.6" : "1"}
          strokeDasharray={on ? "4 3" : "0"}
        />
        <path d="M13 34V15.5l11 12V15.5" stroke="#04181f" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M29 33.6c1.9-2.6 3-4.3 3-5.5a3 3 0 1 0-6 0c0 1.2 1.1 2.9 3 5.5z" fill="#f7f2e9" opacity="0.92" />
      </svg>
    </span>
  );
}

export default function Header({ onOpenBrief }: { onOpenBrief: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const { on, toggle } = useLabels();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV.map((n) => document.getElementById(n.id)).filter(Boolean) as HTMLElement[];
    if (!sections.length || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: [0, 0.2, 0.6] }
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-500 ${
        scrolled
          ? "bg-ink-950/88 shadow-[0_1px_0_rgba(169,220,232,0.14),0_18px_44px_-28px_rgba(0,0,0,0.9)] backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-[1240px] items-center gap-3 px-4 py-3 sm:px-6 lg:py-4">
        <a href="#top" className="focus-ring flex items-center gap-3 rounded-md" aria-label="Laws Window Cleaning, back to top">
          <LogoMark size={scrolled ? 36 : 42} />
          <span className="leading-none">
            <span className="block font-display text-[1.02rem] font-extrabold tracking-[-0.02em] text-paper sm:text-[1.12rem]">
              Laws Window Cleaning
            </span>
            <span className="mt-1 hidden font-mono text-[10px] tracking-[0.22em] text-aqua-300 uppercase sm:block">
              Wimbledon · SW19 · family run
            </span>
          </span>
        </a>

        <nav className="ml-auto hidden items-center gap-1 xl:flex" aria-label="Sections">
          {NAV.map((n) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              className={`focus-ring rounded-md px-3 py-2 text-[13px] font-medium transition-colors duration-200 ${
                active === n.id ? "text-aqua-300" : "text-mist/75 hover:text-paper"
              }`}
            >
              {n.label}
              <span
                className={`mt-1 block h-px origin-left bg-aqua-400 transition-transform duration-300 ${
                  active === n.id ? "scale-x-100" : "scale-x-0"
                }`}
              />
            </a>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2 xl:ml-3">
          <button
            type="button"
            onClick={() => {
              toggle();
              track("source_labels_toggle", { state: on ? "off" : "on" });
            }}
            aria-pressed={on}
            title="Show or hide the [VERIFIED] / [INFERRED] / [PLACEHOLDER] source labels"
            className={`focus-ring hidden items-center gap-2 rounded-full border px-3 py-1.5 font-mono text-[10px] tracking-[0.14em] uppercase transition-colors duration-300 sm:inline-flex ${
              on
                ? "border-lime-signal/45 bg-lime-signal/10 text-lime-signal"
                : "border-[var(--edge)] bg-ink-900/70 text-mist/70 hover:text-paper"
            }`}
          >
            <span
              className={`relative h-3.5 w-6 rounded-full transition-colors duration-300 ${on ? "bg-lime-signal/70" : "bg-mist/25"}`}
            >
              <span
                className={`absolute top-0.5 h-2.5 w-2.5 rounded-full bg-ink-950 transition-all duration-300 ${
                  on ? "left-[13px]" : "left-0.5"
                }`}
              />
            </span>
            Sources
          </button>

          <button
            type="button"
            onClick={onOpenBrief}
            className="focus-ring hidden rounded-full border border-[var(--edge)] bg-ink-900/70 px-3 py-1.5 font-mono text-[10px] tracking-[0.14em] text-mist/80 uppercase transition-colors duration-300 hover:border-aqua-400/50 hover:text-aqua-300 lg:inline-flex"
          >
            Strategy brief
          </button>

          <a
            href={business.phoneHref}
            onClick={() => track("call_click", { location: "header" })}
            className="focus-ring group hidden items-center gap-2 rounded-full border border-aqua-400/40 bg-aqua-400/10 px-4 py-2 text-[13px] font-semibold text-aqua-300 transition-colors duration-300 hover:bg-aqua-400/20 sm:inline-flex"
          >
            <Icon.phone className="h-4 w-4 transition-transform duration-300 group-hover:-rotate-12" />
            <span className="font-mono tracking-tight">{business.phoneDisplay}</span>
          </a>

          <a
            href="#quote"
            onClick={() => track("cta_click", { location: "header", cta: "get_price" })}
            className="focus-ring rounded-full bg-aqua-400 px-4 py-2 text-[13px] font-bold text-ink-950 shadow-[0_10px_28px_-12px_rgba(47,214,198,0.8)] transition-all duration-300 hover:bg-aqua-300 hover:shadow-[0_14px_34px_-10px_rgba(47,214,198,0.9)]"
          >
            Get my price
          </a>
        </div>
      </div>
      <div
        className={`h-px origin-left bg-gradient-to-r from-aqua-400/0 via-aqua-400/60 to-brick-500/0 transition-transform duration-700 ${
          scrolled ? "scale-x-100" : "scale-x-0"
        }`}
      />
    </header>
  );
}

export function StickyBar() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 520);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-50 border-t border-aqua-400/25 bg-ink-950/95 px-3 py-2.5 backdrop-blur-xl transition-transform duration-500 lg:hidden ${
        show ? "translate-y-0" : "translate-y-full"
      }`}
      style={{ paddingBottom: "max(0.625rem, env(safe-area-inset-bottom))" }}
    >
      <div className="flex items-stretch gap-2">
        <a
          href={business.phoneHref}
          onClick={() => track("call_click", { location: "sticky_bar" })}
          className="focus-ring flex flex-1 items-center justify-center gap-2 rounded-xl border border-aqua-400/45 bg-aqua-400/12 py-3 text-[14px] font-bold text-aqua-300 active:scale-[0.98]"
        >
          <Icon.phone className="h-4 w-4" />
          Call now
        </a>
        <a
          href="#quote"
          onClick={() => track("cta_click", { location: "sticky_bar", cta: "get_price" })}
          className="focus-ring flex flex-[1.15] items-center justify-center gap-2 rounded-xl bg-aqua-400 py-3 text-[14px] font-bold text-ink-950 active:scale-[0.98]"
        >
          Get my fixed price
          <Icon.arrow className="h-4 w-4" />
        </a>
      </div>
    </div>
  );
}