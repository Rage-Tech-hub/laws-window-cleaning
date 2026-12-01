import { useEffect, useRef, useState } from "react";
import heroImg from "../assets/hero-terrace.jpg";
import { business, corePostcodes, edgePostcodes } from "../data/facts";
import { Icon, Reveal, Tag, useReducedMotion } from "./primitives";
import { checkCoverage, track, type Coverage } from "../lib/track";

function Headline({ muted = false }: { muted?: boolean }) {
  const cls = `font-display text-[clamp(2.4rem,7.2vw,4.9rem)] leading-[0.94] font-extrabold tracking-[-0.035em] ${
    muted ? "text-mist" : "text-paper"
  }`;
  const inner = (
    <>
      Clean windows,
      <br />
      <span className={muted ? "text-mist" : "text-aqua-300"}>on a date you know,</span>
      <br />
      at a price agreed first.
    </>
  );
  return muted ? (
    <div className={cls}>{inner}</div>
  ) : (
    <h1 className={cls}>{inner}</h1>
  );
}

function PostcodeChecker({ compact = false }: { compact?: boolean }) {
  const [value, setValue] = useState("");
  const [state, setState] = useState<{ result: Coverage; code: string } | null>(null);

  const run = (e: React.FormEvent) => {
    e.preventDefault();
    const r = checkCoverage(value, corePostcodes, edgePostcodes);
    setState(r);
    track("postcode_check", { postcode_area: r.code || "—", result: r.result });
  };

  const msg: Record<Coverage, { tone: string; text: string }> = {
    core: {
      tone: "text-lime-signal border-lime-signal/45 bg-lime-signal/10",
      text: `${state?.code} is on our regular round. Send it over and you'll have a fixed price today.`,
    },
    edge: {
      tone: "text-amber-signal border-amber-signal/45 bg-amber-signal/10",
      text: `${state?.code} is on the edge of our patch — we can usually fit it in. Ask and we'll confirm.`,
    },
    outside: {
      tone: "text-brick-400 border-brick-400/45 bg-brick-500/10",
      text: `${state?.code} looks outside our usual area. Call anyway — if we can't help we'll say so.`,
    },
    invalid: {
      tone: "text-mist border-[var(--edge)] bg-ink-900/70",
      text: "Pop in a full postcode or just the first half, like SW19.",
    },
  };

  return (
    <div className={compact ? "" : "max-w-md"}>
      <form onSubmit={run} className="flex gap-2" noValidate>
        <label className="sr-only" htmlFor="pc">
          Your postcode
        </label>
        <input
          id="pc"
          name="postcode-check"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="e.g. SW19 3RQ"
          autoComplete="postal-code"
          className="focus-ring min-w-0 flex-1 rounded-xl border border-[var(--edge-strong)] bg-ink-900/75 px-4 py-3 font-mono text-[14px] tracking-[0.08em] text-paper uppercase placeholder:text-mist/64 focus:border-aqua-400/70"
        />
        <button
          type="submit"
          className="focus-ring shrink-0 rounded-xl border border-aqua-400/45 bg-aqua-400/12 px-4 py-3 text-[13px] font-bold text-aqua-300 transition-colors duration-300 hover:bg-aqua-400/22"
        >
          Do you cover me?
        </button>
      </form>
      <div aria-live="polite" className="min-h-[2.6rem]">
        {state && (
          <p className={`mt-2 rounded-lg border px-3 py-2 text-[12.5px] leading-snug ${msg[state.result].tone}`}>
            {msg[state.result].text}
          </p>
        )}
      </div>
    </div>
  );
}

export default function Hero() {
  const rootRef = useRef<HTMLElement | null>(null);
  const [wiping, setWiping] = useState(false);
  const reduced = useReducedMotion();
  const rafRef = useRef<number | null>(null);

  const runWipe = () => {
    const el = rootRef.current;
    if (!el) return;
    if (reduced) {
      el.style.setProperty("--wipe", "100%");
      return;
    }
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    setWiping(true);
    const start = performance.now();
    const dur = 1500;
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / dur);
      const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      el.style.setProperty("--wipe", `${(eased * 100).toFixed(2)}%`);
      if (t < 1) rafRef.current = requestAnimationFrame(step);
      else {
        rafRef.current = null;
        setWiping(false);
      }
    };
    rafRef.current = requestAnimationFrame(step);
  };

  useEffect(() => {
    const t = window.setTimeout(runWipe, 340);
    return () => {
      window.clearTimeout(t);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced]);

  return (
    <section
      id="top"
      ref={rootRef as never}
      className="relative overflow-hidden pt-28 pb-16 sm:pt-32 lg:pt-40 lg:pb-24"
    >
      <div className="aurora" aria-hidden="true" />
      <div className="rule-grid absolute inset-0 opacity-70" aria-hidden="true" />
      <div
        className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-ink-950"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-[1240px] items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14">
        {/* -------- copy column -------- */}
        <div>
          <Reveal>
            <div className="mb-6 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-aqua-400/35 bg-aqua-400/10 px-3 py-1.5 font-mono text-[10px] tracking-[0.2em] text-aqua-300 uppercase">
                <Icon.pin className="h-3.5 w-3.5" />
                Wimbledon · Raynes Park · New Malden · Kingston
              </span>
              <Tag status="inferred" note="Service area inferred from the Wimbledon base and the Nextdoor threads the business replies in. Owner to confirm.">
                Service area
              </Tag>
            </div>
          </Reveal>

          {/* squeegee wipe headline */}
          <div className="relative">
            <Headline />
            <div className="wipe-layer" aria-hidden="true">
              <Headline muted />
            </div>
            <div className="wipe-grime" aria-hidden="true" />
            <div className="blade" aria-hidden="true" />
          </div>

          <Reveal delay={120}>
            <p className="mt-7 max-w-xl text-[1.06rem] leading-relaxed text-mist">
              Family-run window, gutter, fascia and conservatory cleaning across south west London and the Surrey
              border. One person, not a rota — so you get the same face, a text the day before, and no invoice for a
              visit you never agreed to.
            </p>
          </Reveal>

          <Reveal delay={200}>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#quote"
                onClick={() => track("cta_click", { location: "hero", cta: "get_price" })}
                className="sheen focus-ring group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl bg-aqua-400 px-7 py-4 text-[15px] font-bold text-ink-950 shadow-[0_18px_44px_-16px_rgba(47,214,198,0.85)] transition-transform duration-300 hover:scale-[1.02] active:scale-[0.99]"
              >
                Get my fixed price
                <Icon.arrow className="h-4.5 w-4.5 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
              <a
                href={business.phoneHref}
                onClick={() => track("call_click", { location: "hero" })}
                className="focus-ring group inline-flex items-center justify-center gap-2.5 rounded-xl border border-[var(--edge-strong)] bg-ink-900/60 px-6 py-4 text-[15px] font-semibold text-paper transition-colors duration-300 hover:border-aqua-400/60 hover:bg-ink-800/70"
              >
                <Icon.phone className="h-4.5 w-4.5 text-aqua-300 transition-transform duration-300 group-hover:-rotate-12" />
                <span className="font-mono tracking-tight">{business.phoneDisplay}</span>
              </a>
            </div>
          </Reveal>

          <Reveal delay={260}>
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-[12.5px] text-mist/80">
              <span className="inline-flex items-center gap-1.5">
                <Icon.check className="h-4 w-4 text-lime-signal" /> Family run, owner-operated
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Icon.clock className="h-4 w-4 text-aqua-300" /> Mon–Sat, 07:00–16:30
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Icon.person className="h-4 w-4 text-aqua-300" /> Recommended by name on Nextdoor
              </span>
              <Tag status="verified" source="https://nextdoor.co.uk/pages/cs-window-cleaning-service/">
                Verified
              </Tag>
            </div>
          </Reveal>

          <Reveal delay={320}>
            <div className="mt-8 rounded-2xl border border-[var(--edge)] bg-ink-900/45 p-4 backdrop-blur-sm sm:p-5">
              <p className="mb-3 font-display text-[15px] font-bold text-paper">
                Are we on your street? Check in two seconds.
              </p>
              <PostcodeChecker />
            </div>
          </Reveal>

          <Reveal delay={360}>
            <button
              type="button"
              onClick={() => {
                runWipe();
                track("hero_wipe_replay", {});
              }}
              disabled={wiping}
              className="focus-ring mt-5 inline-flex items-center gap-2 font-mono text-[10.5px] tracking-[0.18em] text-mist/72 uppercase transition-colors duration-300 hover:text-aqua-300 disabled:opacity-40"
            >
              <Icon.squeegee className="h-4 w-4" />
              {wiping ? "Wiping…" : "Wipe it again"}
            </button>
          </Reveal>
        </div>

        {/* -------- image column -------- */}
        <Reveal delay={140} className="relative">
          <div className="relative overflow-hidden rounded-[22px] border border-[var(--edge-strong)] shadow-[0_50px_90px_-40px_rgba(0,0,0,0.95)]">
            <div className="aspect-[4/5] w-full overflow-hidden sm:aspect-[5/5] lg:aspect-[4/5]">
              <img
                src={heroImg}
                alt="A water-fed pole reaching the first-floor sash windows of a red-brick Victorian terrace in south west London at sunrise"
                className="kenburns h-full w-full object-cover"
                width={1500}
                height={1000}
                decoding="async"
              />
            </div>

            {/* the same squeegee pass clears the photo */}
            <div
              className="pointer-events-none absolute inset-0 backdrop-blur-[5px] backdrop-saturate-50"
              style={{ clipPath: "inset(0 0 0 var(--wipe, 0%))" }}
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/10 to-transparent"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-y-0 w-14 bg-gradient-to-r from-aqua-300/25 to-transparent"
              style={{ left: "var(--wipe, 0%)", transform: "translateX(-56px)" }}
              aria-hidden="true"
            />

            {/* drips */}
            {[14, 38, 61, 84].map((left, i) => (
              <span
                key={left}
                aria-hidden="true"
                className="drip pointer-events-none absolute top-6 h-6 w-[3px] rounded-full bg-gradient-to-b from-transparent via-aqua-300/70 to-aqua-300/0"
                style={{ left: `${left}%`, "--dur": `${4.5 + i * 1.3}s`, "--delay": `${i * 1.7}s` } as React.CSSProperties}
              />
            ))}

            <div className="absolute inset-x-3 bottom-3 flex flex-wrap items-center gap-2 rounded-2xl border border-[var(--edge)] bg-ink-950/78 px-3.5 py-3 backdrop-blur-md sm:inset-x-4 sm:bottom-4">
              <Icon.squeegee className="h-5 w-5 shrink-0 text-aqua-300" />
              <p className="text-[12px] leading-snug text-mist">
                Reach-and-wash from the ground. No ladders on your brickwork, no boots in your beds.
              </p>
            </div>
          </div>

          <div className="mt-3 flex items-start gap-2">
            <Tag status="placeholder" note="No job photos were available. This is a stand-in image — replace with a real before/after pair from the SW19 round.">
              Placeholder photo
            </Tag>
            <p className="text-[11px] leading-snug text-mist/70">Stand-in image. Swap for real job photos before launch.</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}