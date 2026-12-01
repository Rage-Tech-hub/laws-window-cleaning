import { useRef, useState } from "react";
import sashImg from "../assets/sash-window.jpg";
import gutterImg from "../assets/gutter.jpg";
import { Icon, Reveal, SectionHead, Tag, type IconName } from "./primitives";
import {
  coreOffer,
  guarantee,
  painPoints,
  primarySource,
  reasons,
  reviewSlots,
  services,
  steps,
  valueLanguage,
} from "../data/facts";
import { track } from "../lib/track";

/* ================================================================
 * OFFER STRIP
 * ============================================================== */

export function OfferStrip() {
  return (
    <section aria-label="Current offer" className="relative overflow-hidden border-y border-brick-400/30 bg-ink-900">
      <div className="ph-hatch absolute inset-0 opacity-90" aria-hidden="true" />
      <div
        className="absolute inset-0 bg-gradient-to-r from-brick-600/25 via-transparent to-aqua-500/15"
        aria-hidden="true"
      />
      <div className="relative mx-auto flex max-w-[1240px] flex-col items-start gap-5 px-4 py-6 sm:px-6 lg:flex-row lg:items-center lg:gap-8 lg:py-7">
        <div className="flex-1">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-2 rounded-full border border-brick-400/50 bg-brick-500/15 px-3 py-1 font-mono text-[10px] tracking-[0.2em] text-brick-400 uppercase">
              <Icon.tag className="h-3.5 w-3.5" /> Offer on record
            </span>
            <Tag
              status="inferred"
              source={primarySource}
              note="Posted by the business on Nextdoor on 12 Apr 2023. It is a real, sourced offer — but the owner must confirm it is still running before this stays on the page."
            >
              Confirm it is live
            </Tag>
          </div>
          <p className="mt-3 font-display text-[clamp(1.25rem,3.2vw,1.9rem)] leading-tight font-extrabold tracking-[-0.02em] text-paper">
            10% off your first window clean.
          </p>
          <p className="mt-1.5 text-[13px] text-mist/70">
            Published by the business on Nextdoor, 12 April 2023. Ask for it when you get your price.
          </p>
        </div>
        <a
          href="#quote"
          onClick={() => track("cta_click", { location: "offer_strip", cta: "get_price" })}
          className="focus-ring group inline-flex shrink-0 items-center gap-2 rounded-xl border border-brick-400/60 bg-brick-500/20 px-6 py-3.5 text-[14.5px] font-bold text-paper transition-colors duration-300 hover:bg-brick-500/35"
        >
          Claim it with my quote
          <Icon.arrow className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </a>
      </div>
    </section>
  );
}

/* ================================================================
 * PAIN → SOLUTION
 * ============================================================== */

export function PainSection() {
  return (
    <section id="pain" className="relative overflow-hidden bg-ink-900 py-20 lg:py-28">
      <div className="rule-grid absolute inset-0 opacity-40" aria-hidden="true" />
      <div className="relative mx-auto max-w-[1240px] px-4 sm:px-6">
        <SectionHead
          dark
          kicker="What actually goes wrong"
          title={
            <>
              We read the bad reviews
              <br />
              <span className="text-brick-400">of other window cleaners.</span>
            </>
          }
          intro={
            <>
              Not ours — we do not have any yet, and we will not pretend otherwise. These are real, public complaints
              left about other firms covering the same streets. They are the reason this page promises the things it
              promises.
            </>
          }
        />

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {painPoints.map((p, i) => (
            <Reveal key={p.id} delay={i * 90}>
              <article className="lift group relative h-full overflow-hidden rounded-2xl border border-[var(--edge)] bg-ink-950/70 p-6 hover:border-brick-400/45 sm:p-7">
                <div className="ph-hatch absolute inset-x-0 top-0 h-1 opacity-70" aria-hidden="true" />
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.22em] text-brick-400 uppercase">Complaint {i + 1}</p>
                    <h3 className="mt-2 font-display text-[1.35rem] leading-tight font-bold text-paper">{p.theme}</h3>
                  </div>
                  <span className="mt-1 shrink-0 text-brick-400/60">
                    <Icon.warn className="h-6 w-6" />
                  </span>
                </div>

                <blockquote className="mt-5 border-l-2 border-brick-500/60 pl-4 text-[14px] leading-relaxed text-mist/85 italic">
                  “{p.quote}”
                </blockquote>
                <p className="mt-3 font-mono text-[10px] leading-relaxed tracking-[0.08em] text-mist/68 uppercase">
                  {p.source}
                </p>
                <p className="mt-1 font-mono text-[10px] tracking-[0.08em] text-mist/62 uppercase">{p.frequency}</p>

                <div className="mt-6 rounded-xl border border-aqua-400/25 bg-aqua-400/[0.07] p-4">
                  <p className="mb-1.5 inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-aqua-300 uppercase">
                    <Icon.squeegee className="h-3.5 w-3.5" /> How we work instead
                  </p>
                  <p className="text-[14px] leading-relaxed text-paper/90">{p.answer}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <div className="mt-12 rounded-2xl border border-[var(--edge)] bg-ink-950/60 p-6 sm:p-8">
            <h3 className="font-display text-[1.2rem] font-bold text-paper">
              And here is what people actually praise, in their own words
            </h3>
            <p className="mt-2 max-w-2xl text-[14px] text-mist/75">
              Mined from public 4 and 5-star reviews of local firms. Every one of these is now part of how we work.
            </p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {valueLanguage.map((v, i) => (
                <Reveal as="li" key={v.phrase} delay={i * 60}>
                  <div className="h-full rounded-xl border border-lime-signal/20 bg-lime-signal/[0.06] p-4">
                    <p className="text-[13.5px] leading-relaxed text-paper/90">{v.phrase}</p>
                    <p className="mt-2 font-mono text-[9.5px] tracking-[0.12em] text-lime-signal/70 uppercase">
                      {v.source}
                    </p>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ================================================================
 * SERVICES — interactive house explorer
 * ============================================================== */

function HouseSvg({ active, onPick }: { active: string; onPick: (id: string) => void }) {
  const hot = (id: string) => active === id;
  const stroke = (id: string) => (hot(id) ? "#2fd6c6" : "rgba(169,220,232,0.5)");
  const glow = (id: string) => (hot(id) ? "url(#hotGlow)" : "none");

  const bind = (id: string, label: string) => ({
    role: "button" as const,
    tabIndex: 0,
    "aria-label": label,
    "aria-pressed": hot(id),
    onClick: () => {
      onPick(id);
      track("service_select", { service_id: id });
    },
    onKeyDown: (e: React.KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        onPick(id);
        track("service_select", { service_id: id });
      }
    },
    className: "cursor-pointer outline-none focus-visible:opacity-90",
    style: { filter: glow(id) },
  });

  return (
    <svg viewBox="0 0 660 470" className="h-auto w-full" role="img" aria-label="Diagram of a London terraced house showing the parts we clean">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0b3543" />
          <stop offset="100%" stopColor="#04181f" />
        </linearGradient>
        <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#6fe9dc" stopOpacity="0.55" />
          <stop offset="48%" stopColor="#a9dce8" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#1a627a" stopOpacity="0.5" />
        </linearGradient>
        <pattern id="brick" width="26" height="14" patternUnits="userSpaceOnUse">
          <rect width="26" height="14" fill="#5b2b20" />
          <path d="M0 0h26M0 7h26M13 0v7M0 7v7M26 7v7" stroke="#7a3a2a" strokeWidth="1.6" />
        </pattern>
        <filter id="hotGlow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="0" stdDeviation="7" floodColor="#2fd6c6" floodOpacity="0.85" />
        </filter>
      </defs>

      <rect width="660" height="470" fill="url(#sky)" />
      <circle cx="565" cy="70" r="34" fill="#f2a93b" opacity="0.16" />
      <circle cx="565" cy="70" r="17" fill="#f2a93b" opacity="0.3" />

      {/* ground */}
      <rect x="0" y="420" width="660" height="50" fill="#072731" />
      <path d="M0 420h660" stroke="rgba(169,220,232,0.3)" strokeWidth="2" />

      {/* roof */}
      <polygon points="70,124 262,38 454,124" fill="#2a2f36" />
      <polygon points="70,124 262,38 454,124" fill="none" stroke="rgba(169,220,232,0.25)" strokeWidth="2" />
      <rect x="352" y="46" width="34" height="52" fill="url(#brick)" />
      <rect x="348" y="40" width="42" height="9" fill="#3a4048" />

      {/* facade */}
      <rect x="92" y="124" width="340" height="296" fill="url(#brick)" />
      <rect x="92" y="124" width="340" height="296" fill="#04181f" opacity="0.28" />

      {/* FASCIA / SOFFIT hotspot — bargeboards along the roof slopes */}
      <g {...bind("fascia", "Fascia and soffit cleaning")}>
        <path d="M62 130 L262 30 L462 130" fill="none" stroke={stroke("fascia")} strokeWidth="11" strokeLinejoin="round" />
        <path d="M62 130 L262 30 L462 130" fill="none" stroke="#e8e2d6" strokeWidth="6" strokeLinejoin="round" opacity={hot("fascia") ? 1 : 0.75} />
      </g>

      {/* GUTTERS hotspot */}
      <g {...bind("gutters", "Gutter clearing")}>
        <rect x="58" y="132" width="408" height="15" rx="4" fill="#12181d" stroke={stroke("gutters")} strokeWidth={hot("gutters") ? 3 : 1.6} />
        <rect x="440" y="140" width="13" height="282" rx="4" fill="#12181d" stroke={stroke("gutters")} strokeWidth={hot("gutters") ? 3 : 1.6} />
        {hot("gutters") && (
          <>
            <path d="M120 147h40M240 147h40M340 147h40" stroke="#2fd6c6" strokeWidth="3" strokeLinecap="round" opacity="0.8" />
            <path d="M446 200v34M446 300v34" stroke="#2fd6c6" strokeWidth="3" strokeLinecap="round" opacity="0.8" />
          </>
        )}
      </g>

      {/* WINDOWS hotspot */}
      <g {...bind("windows", "Window cleaning")}>
        {[
          [126, 172],
          [300, 172],
          [126, 288],
        ].map(([x, y]) => (
          <g key={`${x}-${y}`}>
            <rect x={x} y={y} width="76" height="96" rx="2" fill="url(#glass)" stroke={stroke("windows")} strokeWidth={hot("windows") ? 4 : 2.4} />
            <path d={`M${x} ${y + 48}h76M${x + 38} ${y}v96`} stroke="#efe8dc" strokeWidth="3" opacity="0.85" />
            <rect x={x - 6} y={y + 96} width="88" height="8" rx="2" fill="#efe8dc" opacity="0.9" />
          </g>
        ))}
      </g>

      {/* door */}
      <g>
        <rect x="300" y="288" width="76" height="132" rx="3" fill="#123b3f" stroke="rgba(169,220,232,0.4)" strokeWidth="2" />
        <rect x="312" y="300" width="52" height="34" rx="2" fill="url(#glass)" stroke="rgba(169,220,232,0.45)" strokeWidth="1.6" />
        <circle cx="364" cy="358" r="4" fill="#f2a93b" />
        <rect x="292" y="420" width="92" height="8" fill="#3a4048" />
      </g>

      {/* CONSERVATORY hotspot */}
      <g {...bind("conservatory", "Conservatory and glass roof cleaning")}>
        <polygon points="452,318 546,268 640,318" fill="url(#glass)" stroke={stroke("conservatory")} strokeWidth={hot("conservatory") ? 4 : 2.4} strokeLinejoin="round" />
        <rect x="462" y="318" width="168" height="102" fill="url(#glass)" stroke={stroke("conservatory")} strokeWidth={hot("conservatory") ? 4 : 2.4} />
        <path d="M546 268v50M462 318h168M518 318v102M574 318v102" stroke="#efe8dc" strokeWidth="2.6" opacity="0.75" />
        <path d="M498 293 L546 268 L594 293" fill="none" stroke="#efe8dc" strokeWidth="2" opacity="0.6" />
      </g>

      {/* pins */}
      {[
        { id: "windows", x: 164, y: 220, n: "1" },
        { id: "gutters", x: 232, y: 139, n: "2" },
        { id: "fascia", x: 372, y: 82, n: "3" },
        { id: "conservatory", x: 546, y: 356, n: "4" },
      ].map((p) => (
        <g key={p.id} {...bind(p.id, `Show ${p.id}`)}>
          {hot(p.id) && <circle cx={p.x} cy={p.y} r="15" fill="#2fd6c6" opacity="0.35" className="pulsering" />}
          <circle cx={p.x} cy={p.y} r="14" fill={hot(p.id) ? "#2fd6c6" : "#04181f"} stroke="#2fd6c6" strokeWidth="2" />
          <text
            x={p.x}
            y={p.y + 5}
            textAnchor="middle"
            fontSize="14"
            fontFamily="IBM Plex Mono, monospace"
            fontWeight="600"
            fill={hot(p.id) ? "#04181f" : "#6fe9dc"}
          >
            {p.n}
          </text>
        </g>
      ))}
    </svg>
  );
}

export function ServicesSection() {
  const [active, setActive] = useState("windows");
  const current = services.find((s) => s.id === active) ?? services[0];

  return (
    <section id="clean" className="mesh-paper relative overflow-hidden py-20 text-ink-950 lg:py-28">
      <div className="relative mx-auto max-w-[1240px] px-4 sm:px-6">
        <SectionHead
          kicker="What we clean"
          title={
            <>
              Four jobs, one visit.
              <br />
              <span className="text-brick-500">Tap the house.</span>
            </>
          }
          intro="Everything below is listed on the business's own Nextdoor page. Tap a part of the house to see exactly what is included — and what we do not quietly leave out."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
          <Reveal className="relative">
            <div className="overflow-hidden rounded-2xl border border-ink-950/12 bg-ink-950 shadow-[0_40px_80px_-40px_rgba(4,24,31,0.6)]">
              <HouseSvg active={active} onPick={setActive} />
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {services.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => {
                    setActive(s.id);
                    track("service_select", { service_id: s.id, via: "chip" });
                  }}
                  className={`focus-ring rounded-full border px-3.5 py-1.5 font-mono text-[10.5px] tracking-[0.14em] uppercase transition-all duration-300 ${
                    active === s.id
                      ? "border-ink-950 bg-ink-950 text-aqua-300"
                      : "border-ink-950/20 bg-white/50 text-ink-800 hover:border-ink-950/50"
                  }`}
                >
                  {String(i + 1).padStart(2, "0")} {s.name}
                </button>
              ))}
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="sticky top-28 rounded-2xl border border-ink-950/12 bg-white/70 p-6 backdrop-blur-sm sm:p-8">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-ink-950 text-aqua-300">
                  <Icon.drop className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-[1.6rem] leading-tight font-extrabold tracking-[-0.02em]">
                    {current.name}
                  </h3>
                  <p className="mt-1 text-[14px] text-ink-800/80">{current.tagline}</p>
                </div>
              </div>

              <ul className="mt-6 space-y-3">
                {current.included.map((item) => (
                  <li key={item} className="flex gap-3 text-[14.5px] leading-relaxed text-ink-900">
                    <Icon.check className="mt-0.5 h-4.5 w-4.5 shrink-0 text-aqua-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 rounded-xl border border-dashed border-brick-500/45 bg-brick-500/[0.07] p-4">
                <div className="flex items-center gap-2">
                  <Icon.tag className="h-4 w-4 text-brick-600" />
                  <p className="font-mono text-[10px] tracking-[0.18em] text-brick-600 uppercase">Price</p>
                </div>
                <p className="mt-2 text-[14px] leading-relaxed text-ink-900">
                  No price is published anywhere by this business, so none is shown here. We will not invent a “from”
                  figure. Send your postcode and you get a real fixed price by text.
                </p>
                <Tag status="placeholder" className="mt-3">
                  Owner to supply pricing
                </Tag>
              </div>

              <a
                href="#quote"
                onClick={() => track("cta_click", { location: "services", cta: "get_price", service: current.id })}
                className="focus-ring mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-ink-950 px-6 py-3.5 text-[14.5px] font-bold text-paper transition-all duration-300 hover:bg-ink-800"
              >
                Price this for my house
                <Icon.arrow className="h-4 w-4" />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ================================================================
 * THE STANDARD — before / after
 * ============================================================== */

export function StandardSection() {
  const [pos, setPos] = useState(46);
  const fired = useRef(false);

  const onMove = (v: number) => {
    setPos(v);
    if (!fired.current && Math.abs(v - 46) > 18) {
      fired.current = true;
      track("before_after_drag", { final_position: String(v) });
    }
  };

  return (
    <section id="standard" className="relative overflow-hidden bg-ink-950 py-20 lg:py-28">
      <div className="aurora opacity-60" aria-hidden="true" />
      <div className="relative mx-auto max-w-[1240px] px-4 sm:px-6">
        <div className="grid items-end gap-8 lg:grid-cols-[1fr_auto]">
          <SectionHead
            dark
            kicker="The standard we leave"
            title={
              <>
                Glass, frames and sills.
                <br />
                <span className="text-aqua-300">Corners included.</span>
              </>
            }
            intro="The most common bad review in this trade is not “they never came”. It is “they came, and the windows were still smeared”. Drag the blade and see the difference we mean."
          />
          <Reveal delay={140}>
            <div className="rounded-2xl border border-[var(--edge)] bg-ink-900/60 p-5">
              <p className="font-mono text-[10px] tracking-[0.2em] text-aqua-300 uppercase">Our finish checklist</p>
              <ul className="mt-3 space-y-2 text-[13.5px] text-mist">
                {["No run marks or drips", "Sills wiped, not just glass", "Corners done by hand", "Checked in daylight"].map(
                  (t) => (
                    <li key={t} className="flex items-center gap-2">
                      <Icon.check className="h-4 w-4 shrink-0 text-lime-signal" />
                      {t}
                    </li>
                  )
                )}
              </ul>
            </div>
          </Reveal>
        </div>

        <Reveal delay={120}>
          <div className="mt-12 overflow-hidden rounded-[22px] border border-[var(--edge-strong)] bg-ink-900 shadow-[0_50px_90px_-45px_rgba(0,0,0,0.95)]">
            <div className="relative aspect-[16/11] w-full select-none sm:aspect-[16/8]">
              <img
                src={sashImg}
                alt="A clean white Victorian sash window on a red-brick London terrace after cleaning"
                className="absolute inset-0 h-full w-full object-cover"
                loading="lazy"
                decoding="async"
              />
              <div
                className="absolute inset-0"
                style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
                aria-hidden="true"
              >
                <img
                  src={sashImg}
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover"
                  style={{ filter: "blur(2px) saturate(0.35) brightness(0.72) contrast(0.92) sepia(0.4)" }}
                  loading="lazy"
                  decoding="async"
                />
                <div
                  className="absolute inset-0 opacity-70 mix-blend-multiply"
                  style={{
                    backgroundImage:
                      "radial-gradient(30% 40% at 22% 28%, rgba(122,110,74,0.85), transparent 70%), radial-gradient(26% 34% at 68% 62%, rgba(96,104,78,0.8), transparent 70%), radial-gradient(34% 30% at 44% 88%, rgba(140,120,80,0.75), transparent 72%)",
                  }}
                />
                <div
                  className="absolute inset-0 opacity-35"
                  style={{
                    backgroundImage:
                      "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='d'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.7' numOctaves='4'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23d)'/%3E%3C/svg%3E\")",
                    mixBlendMode: "overlay",
                  }}
                />
              </div>

              {/* divider + blade */}
              <div className="pointer-events-none absolute inset-y-0 w-[3px] bg-aqua-300 shadow-[0_0_24px_5px_rgba(47,214,198,0.5)]" style={{ left: `${pos}%` }} aria-hidden="true" />
              <div
                className="pointer-events-none absolute flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-aqua-300 bg-ink-950/85 backdrop-blur"
                style={{ left: `${pos}%`, top: "50%" }}
                aria-hidden="true"
              >
                <Icon.squeegee className="h-5 w-5 text-aqua-300" />
              </div>

              <span className="pointer-events-none absolute top-4 left-4 rounded-full border border-brick-400/50 bg-ink-950/80 px-3 py-1 font-mono text-[10px] tracking-[0.18em] text-brick-400 uppercase">
                Before
              </span>
              <span className="pointer-events-none absolute top-4 right-4 rounded-full border border-aqua-400/50 bg-ink-950/80 px-3 py-1 font-mono text-[10px] tracking-[0.18em] text-aqua-300 uppercase">
                After
              </span>

              <label className="sr-only" htmlFor="ba">
                Drag to compare before and after
              </label>
              <input
                id="ba"
                type="range"
                min={2}
                max={98}
                value={pos}
                onChange={(e) => onMove(Number(e.target.value))}
                className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
                aria-valuetext={`${pos}% cleaned`}
              />
            </div>

            <div className="flex flex-wrap items-center gap-3 border-t border-[var(--edge)] px-5 py-4">
              <Tag status="placeholder" note="The 'before' side is the same photo with a simulated grime filter applied in the browser. Replace both sides with a real before/after pair from a job.">
                Simulated comparison
              </Tag>
              <p className="text-[12px] text-mist/60">
                Drag the handle — or use the arrow keys. The “before” side is a filter over the same photo, not a real
                job yet.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ================================================================
 * SOCIAL PROOF
 * ============================================================== */

export function ProofSection() {
  return (
    <section id="reviews" className="mesh-paper relative overflow-hidden py-20 text-ink-950 lg:py-28">
      <div className="relative mx-auto max-w-[1240px] px-4 sm:px-6">
        <SectionHead
          kicker="Social proof"
          title={
            <>
              We are not going to
              <br />
              <span className="text-brick-500">invent five-star reviews.</span>
            </>
          }
          intro="Competitors in this market show 21, 205 and 400+ reviews. This business has 4 Nextdoor Faves and a neighbour who recommended it by name. That is the honest position, so that is what the page says — and these slots are waiting for the real thing."
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {reviewSlots.map((slot, i) => (
            <Reveal key={slot.name} delay={i * 90}>
              <article className="ph-hatch lift h-full rounded-2xl border-2 border-dashed border-brick-500/40 bg-white/60 p-6">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  {[0, 1, 2, 3, 4].map((s) => (
                    <svg key={s} viewBox="0 0 24 24" className="h-4 w-4 text-brick-500/35" fill="currentColor">
                      <path d="m12 2.6 2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.5 6.1 20.6l1.2-6.5L2.5 9.5l6.6-.9z" />
                    </svg>
                  ))}
                  <span className="ml-2 font-mono text-[10px] tracking-[0.14em] text-brick-600/70 uppercase">empty</span>
                </div>
                <p className="mt-4 font-display text-[1.05rem] leading-snug font-bold text-ink-900/70">
                  “Your customer's words go here — pasted exactly as they wrote them.”
                </p>
                <div className="mt-5 space-y-1.5 font-mono text-[10.5px] tracking-[0.1em] text-ink-800/55 uppercase">
                  <p>Name: first name + initial</p>
                  <p>Area: {slot.area}</p>
                  <p>Job: {slot.service}</p>
                  <p>Platform + date</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-[1.4fr_1fr]">
          <Reveal>
            <div className="h-full rounded-2xl border border-ink-950/12 bg-white/70 p-6 sm:p-7">
              <h3 className="font-display text-[1.15rem] font-bold">What is real and checkable today</h3>
              <ul className="mt-4 space-y-3 text-[14.5px] leading-relaxed text-ink-900">
                <li className="flex gap-3">
                  <Icon.check className="mt-0.5 h-4.5 w-4.5 shrink-0 text-aqua-500" />
                  <span>
                    Listed on Nextdoor as <strong>Laws window cleaning</strong>, London — with hours, phone number and
                    email published.
                  </span>
                </li>
                <li className="flex gap-3">
                  <Icon.check className="mt-0.5 h-4.5 w-4.5 shrink-0 text-aqua-500" />
                  <span>Recommended by name in a neighbour's reply to a “can anyone recommend a local window cleaner?” thread.</span>
                </li>
                <li className="flex gap-3">
                  <Icon.check className="mt-0.5 h-4.5 w-4.5 shrink-0 text-aqua-500" />
                  <span>4 Faves from neighbours on the Nextdoor business page.</span>
                </li>
                <li className="flex gap-3">
                  <Icon.check className="mt-0.5 h-4.5 w-4.5 shrink-0 text-aqua-500" />
                  <span>Described in the owner's own words as a family-run business cleaning windows around Surrey.</span>
                </li>
              </ul>
              <div className="mt-5 flex flex-wrap items-center gap-2">
                <Tag status="verified" source="https://nextdoor.co.uk/pages/cs-window-cleaning-service/">
                  Verified
                </Tag>
                <a
                  href="https://nextdoor.co.uk/pages/cs-window-cleaning-service/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline-grow font-mono text-[10.5px] tracking-[0.12em] text-brick-600 uppercase"
                >
                  See the listing →
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="h-full rounded-2xl border border-ink-950/12 bg-ink-950 p-6 text-paper sm:p-7">
              <Icon.warn className="h-6 w-6 text-amber-signal" />
              <h3 className="mt-3 font-display text-[1.15rem] font-bold">The one thing to fix first</h3>
              <p className="mt-3 text-[14px] leading-relaxed text-mist">
                Set up a Google Business Profile and ask every customer on the round for a review. Ten reviews with a
                star rating will do more for this page than any design change. Until then the hero trust line says
                “family run” instead of a rating — because there is no rating to show.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ================================================================
 * WHY CHOOSE US — sticky two column
 * ============================================================== */

export function WhySection() {
  return (
    <section id="why" className="relative overflow-hidden bg-ink-900 py-20 lg:py-28">
      <div className="rule-grid absolute inset-0 opacity-40" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-[1240px] gap-10 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHead
            dark
            kicker="Why choose us"
            title={
              <>
                A one-man round
                <br />
                <span className="text-aqua-300">beats a rota.</span>
              </>
            }
            intro="Every large firm covering these postcodes sells you a team. That is exactly why nobody there can promise you the same person, a set day, or a price that does not drift."
          />
          <Reveal delay={180}>
            <div className="mt-8 overflow-hidden rounded-2xl border border-[var(--edge)]">
              <img
                src={gutterImg}
                alt="A freshly cleared black rain gutter and downpipe on a red-brick London terrace"
                className="h-52 w-full object-cover"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="mt-2">
              <Tag status="placeholder" note="Stand-in image. Replace with a real photo of a cleared gutter from a job, ideally with the downpipe in frame.">
                Placeholder photo
              </Tag>
            </div>
          </Reveal>
        </div>

        <ul className="space-y-4">
          {reasons.map((r, i) => {
            const Ico = Icon[r.icon as IconName];
            return (
              <Reveal as="li" key={r.title} delay={i * 70}>
                <div className="lift group flex gap-5 rounded-2xl border border-[var(--edge)] bg-ink-950/60 p-6 hover:border-aqua-400/45 hover:bg-ink-950/80 sm:p-7">
                  <span className="mt-0.5 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-aqua-400/30 bg-aqua-400/10 text-aqua-300 transition-colors duration-300 group-hover:bg-aqua-400/20">
                    <Ico className="h-5.5 w-5.5" />
                  </span>
                  <div>
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-[10px] tracking-[0.2em] text-mist/64">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <h3 className="font-display text-[1.2rem] leading-snug font-bold text-paper">{r.title}</h3>
                    </div>
                    <p className="mt-2 text-[14.5px] leading-relaxed text-mist/85">{r.body}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* ================================================================
 * HOW IT WORKS + OFFER + GUARANTEE
 * ============================================================== */

export function HowSection() {
  return (
    <section id="how" className="mesh-paper relative overflow-hidden py-20 text-ink-950 lg:py-28">
      <div className="relative mx-auto max-w-[1240px] px-4 sm:px-6">
        <SectionHead
          kicker="How it works"
          title={
            <>
              Three steps.
              <br />
              <span className="text-brick-500">No home visit needed.</span>
            </>
          }
        />

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 110}>
              <article className="lift relative h-full overflow-hidden rounded-2xl border border-ink-950/12 bg-white/70 p-7 hover:border-ink-950/35">
                <span className="pointer-events-none absolute -top-6 -right-2 font-display text-[6rem] leading-none font-extrabold text-ink-950/[0.06]">
                  {s.n}
                </span>
                <span className="relative inline-flex h-9 items-center rounded-full bg-ink-950 px-3 font-mono text-[11px] tracking-[0.16em] text-aqua-300">
                  STEP {s.n}
                </span>
                <h3 className="relative mt-5 font-display text-[1.35rem] leading-tight font-extrabold tracking-[-0.02em]">
                  {s.title}
                </h3>
                <p className="relative mt-3 text-[14.5px] leading-relaxed text-ink-900/85">{s.body}</p>
                <p className="relative mt-5 border-t border-ink-950/10 pt-4 font-mono text-[10.5px] tracking-[0.12em] text-brick-600 uppercase">
                  {s.meta}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        {/* offer */}
        <Reveal delay={80}>
          <div className="mt-10 grid gap-0 overflow-hidden rounded-2xl border border-ink-950/15 bg-ink-950 text-paper lg:grid-cols-[1.25fr_0.75fr]">
            <div className="p-7 sm:p-10">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-2 rounded-full border border-aqua-400/40 bg-aqua-400/10 px-3 py-1 font-mono text-[10px] tracking-[0.2em] text-aqua-300 uppercase">
                  <Icon.tag className="h-3.5 w-3.5" /> The core offer
                </span>
                <Tag status={coreOffer.status} note={coreOffer.note}>
                  Needs sign-off
                </Tag>
              </div>
              <h3 className="mt-5 font-display text-[clamp(1.6rem,3.4vw,2.35rem)] leading-[1.05] font-extrabold tracking-[-0.025em]">
                {coreOffer.title}
              </h3>
              <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-mist">{coreOffer.detail}</p>
              <a
                href="#quote"
                onClick={() => track("cta_click", { location: "offer", cta: "get_price" })}
                className="focus-ring mt-7 inline-flex items-center gap-2 rounded-xl bg-aqua-400 px-6 py-3.5 text-[14.5px] font-bold text-ink-950 transition-transform duration-300 hover:scale-[1.02]"
              >
                Start with a price
                <Icon.arrow className="h-4 w-4" />
              </a>
            </div>

            {/* guarantee */}
            <div className="relative border-t border-[var(--edge)] bg-ink-900 p-7 sm:p-10 lg:border-t-0 lg:border-l">
              <div className="flex items-center gap-2">
                <Icon.shield className="h-5 w-5 text-lime-signal" />
                <p className="font-mono text-[10px] tracking-[0.2em] text-lime-signal uppercase">Risk reversal</p>
              </div>
              <h3 className="mt-4 font-display text-[1.5rem] leading-tight font-extrabold">{guarantee.title}</h3>
              <ul className="mt-4 space-y-2.5 text-[14px] leading-relaxed text-mist">
                {guarantee.lines.map((l) => (
                  <li key={l} className="flex gap-2.5">
                    <Icon.check className="mt-0.5 h-4 w-4 shrink-0 text-lime-signal" />
                    {l}
                  </li>
                ))}
              </ul>
              <div className="mt-5 rounded-lg border border-dashed border-brick-400/50 bg-brick-500/10 p-3">
                <Tag status={guarantee.status}>Proposed</Tag>
                <p className="mt-2 text-[12px] leading-relaxed text-mist/75">
                  This wording is a recommendation, not a published promise. It goes live only once the owner agrees to
                  honour it.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}