import { useEffect, useMemo, useState } from "react";
import {
  abTests,
  auditFacts,
  benchmarks,
  business,
  checklist,
  competitors,
  coreOffer,
  currentHeadline,
  guarantee,
  painPoints,
  positioning,
  primaryAction,
  secondaryAction,
  siteProblems,
  sources,
  trackingEvents,
  unclaimed,
  valueLanguage,
  weaknesses,
} from "../data/facts";
import { Icon, Reveal, Tag } from "./primitives";
import { downloadStandalone } from "../lib/standalone";
import { subscribe, track, type TrackedEvent } from "../lib/track";
import { LogoMark } from "./Header";

const CK = "lwc.checklist.v1";

function Block({
  n,
  title,
  sub,
  children,
}: {
  n: string;
  title: string;
  sub?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="border-t border-[var(--edge)] py-14 first:border-t-0 lg:py-20">
      <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
        <Reveal>
          <div className="flex flex-wrap items-baseline gap-4">
            <span className="font-mono text-[11px] tracking-[0.24em] text-brick-400 uppercase">{n}</span>
            <h2 className="font-display text-[clamp(1.6rem,4vw,2.6rem)] leading-tight font-extrabold tracking-[-0.03em] text-paper">
              {title}
            </h2>
          </div>
          {sub && <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-mist/80">{sub}</p>}
        </Reveal>
        <div className="mt-9">{children}</div>
      </div>
    </section>
  );
}

function ChecklistBlock() {
  const [done, setDone] = useState<Record<string, boolean>>({});
  const [onlyCritical, setOnlyCritical] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(CK);
      if (raw) setDone(JSON.parse(raw));
    } catch {
      /* ignore */
    }
  }, []);

  const toggle = (id: string) => {
    setDone((d) => {
      const next = { ...d, [id]: !d[id] };
      try {
        localStorage.setItem(CK, JSON.stringify(next));
      } catch {
        /* ignore */
      }
      return next;
    });
  };

  const shown = onlyCritical ? checklist.filter((c) => c.critical) : checklist;
  const doneCount = checklist.filter((c) => done[c.id]).length;
  const pct = Math.round((doneCount / checklist.length) * 100);

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center gap-4 rounded-2xl border border-[var(--edge)] bg-ink-900/60 p-5">
        <div className="min-w-[190px] flex-1">
          <div className="flex items-baseline justify-between gap-3">
            <p className="font-mono text-[10px] tracking-[0.18em] text-mist/60 uppercase">Ready to launch</p>
            <p className="font-display text-[1.4rem] font-extrabold text-aqua-300">
              {doneCount}
              <span className="text-mist/64">/{checklist.length}</span>
            </p>
          </div>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-ink-950">
            <div
              className="h-full rounded-full bg-gradient-to-r from-aqua-500 via-aqua-400 to-lime-signal transition-[width] duration-700 ease-out"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>
        <button
          type="button"
          onClick={() => setOnlyCritical((v) => !v)}
          aria-pressed={onlyCritical}
          className={`focus-ring rounded-full border px-4 py-2 font-mono text-[10px] tracking-[0.16em] uppercase transition-colors duration-300 ${
            onlyCritical ? "border-brick-400/60 bg-brick-500/15 text-brick-400" : "border-[var(--edge)] text-mist/70 hover:text-paper"
          }`}
        >
          Blocking items only
        </button>
        <button
          type="button"
          onClick={() => {
            setDone({});
            try {
              localStorage.removeItem(CK);
            } catch {
              /* ignore */
            }
          }}
          className="focus-ring rounded-full border border-[var(--edge)] px-4 py-2 font-mono text-[10px] tracking-[0.16em] text-mist/70 uppercase transition-colors duration-300 hover:text-paper"
        >
          Reset
        </button>
      </div>

      <ul className="grid gap-2.5 lg:grid-cols-2">
        {shown.map((c) => (
          <li key={c.id}>
            <button
              type="button"
              onClick={() => toggle(c.id)}
              aria-pressed={Boolean(done[c.id])}
              className={`focus-ring flex w-full items-start gap-3.5 rounded-xl border p-4 text-left transition-all duration-300 ${
                done[c.id]
                  ? "border-lime-signal/35 bg-lime-signal/[0.07]"
                  : "border-[var(--edge)] bg-ink-950/50 hover:border-aqua-400/40"
              }`}
            >
              <span
                className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors duration-300 ${
                  done[c.id] ? "border-lime-signal bg-lime-signal text-ink-950" : "border-mist/40"
                }`}
              >
                {done[c.id] && <Icon.check className="h-3.5 w-3.5" />}
              </span>
              <span className="flex-1">
                <span className={`block text-[14px] leading-snug ${done[c.id] ? "text-mist/70 line-through" : "text-paper/90"}`}>
                  {c.text}
                </span>
                <span className="mt-1.5 flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[9.5px] tracking-[0.16em] text-mist/68 uppercase">{c.owner}</span>
                  {c.critical && (
                    <span className="font-mono text-[9.5px] tracking-[0.16em] text-brick-400 uppercase">· blocks launch</span>
                  )}
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function BenchmarkChart() {
  const max = Math.max(...benchmarks.map((b) => b.value));
  return (
    <ul className="space-y-3">
      {benchmarks.map((b, i) => (
        <Reveal as="li" key={b.label} delay={i * 70}>
          <div className="flex items-center gap-4">
            <div className="w-full">
              <div className="mb-1.5 flex items-baseline justify-between gap-3">
                <span className="text-[13px] text-mist/85">{b.label}</span>
                <span className="font-mono text-[13px] font-semibold" style={{ color: b.hue }}>
                  {b.value}%
                </span>
              </div>
              <div className="h-2.5 overflow-hidden rounded-full bg-ink-950">
                <div
                  className="h-full rounded-full transition-[width] duration-1000 ease-out"
                  style={{ width: `${(b.value / max) * 100}%`, backgroundColor: b.hue }}
                />
              </div>
            </div>
          </div>
        </Reveal>
      ))}
    </ul>
  );
}

function EventStream() {
  const [events, setEvents] = useState<TrackedEvent[]>([]);
  useEffect(() => subscribe(setEvents), []);

  return (
    <div className="rounded-2xl border border-[var(--edge)] bg-ink-950/70 p-5">
      <div className="flex items-center justify-between gap-3">
        <p className="font-mono text-[10px] tracking-[0.18em] text-aqua-300 uppercase">Live event stream</p>
        <span className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] text-mist/68 uppercase">
          <span className="h-1.5 w-1.5 rounded-full bg-lime-signal" />
          window.dataLayer
        </span>
      </div>
      <p className="mt-2 text-[12.5px] text-mist/60">
        Every event below has genuinely fired on this page and been pushed to <span className="font-mono">dataLayer</span>,
        ready for a GA4 or Google Ads tag. Go and click something, then come back.
      </p>
      <ul className="mt-4 max-h-72 space-y-1.5 overflow-y-auto pr-1">
        {events.length === 0 && (
          <li className="rounded-lg border border-dashed border-[var(--edge)] px-3 py-6 text-center font-mono text-[11px] text-mist/64">
            No events yet
          </li>
        )}
        {events.map((e) => (
          <li key={e.id} className="rounded-lg border border-[var(--edge)] bg-ink-900/60 px-3 py-2 font-mono text-[11.5px]">
            <span className="text-aqua-300">{e.name}</span>
            <span className="ml-2 text-mist/64">
              {new Date(e.at).toLocaleTimeString("en-GB", { hour12: false })}
            </span>
            {Object.keys(e.params).length > 0 && (
              <span className="mt-0.5 block break-words text-mist/72">
                {Object.entries(e.params)
                  .map(([k, v]) => `${k}=${v}`)
                  .join("  ")}
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Brief({ onClose }: { onClose: () => void }) {
  const unknowns = useMemo(() => auditFacts.filter((f) => f.status === "placeholder"), []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  return (
    <div className="min-h-screen bg-ink-950">
      {/* brief header */}
      <header className="sticky top-0 z-40 border-b border-[var(--edge)] bg-ink-950/92 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1180px] flex-wrap items-center gap-3 px-4 py-3 sm:px-6">
          <LogoMark size={34} />
          <div className="mr-auto leading-tight">
            <p className="font-display text-[15px] font-extrabold text-paper">Strategy brief &amp; handover</p>
            <p className="font-mono text-[9.5px] tracking-[0.18em] text-aqua-300 uppercase">
              Laws window cleaning · Wimbledon
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              downloadStandalone();
              track("download_standalone_html", {});
            }}
            className="focus-ring inline-flex items-center gap-2 rounded-full bg-aqua-400 px-4 py-2 text-[12.5px] font-bold text-ink-950 transition-transform duration-300 hover:scale-[1.03]"
          >
            <Icon.doc className="h-4 w-4" />
            Download the HTML file
          </button>
          <button
            type="button"
            onClick={onClose}
            className="focus-ring inline-flex items-center gap-2 rounded-full border border-[var(--edge-strong)] px-4 py-2 text-[12.5px] font-semibold text-mist transition-colors duration-300 hover:text-paper"
          >
            ← Back to the page
          </button>
        </div>
      </header>

      {/* recommendation */}
      <Block
        n="Recommendation"
        title="One positioning, one offer, one action."
        sub="Everything below this block is the evidence for these three decisions."
      >
        <div className="grid gap-4 lg:grid-cols-[1.3fr_0.7fr]">
          <Reveal>
            <div className="h-full rounded-2xl border border-aqua-400/35 bg-gradient-to-br from-aqua-400/[0.12] to-transparent p-7 sm:p-9">
              <p className="font-mono text-[10px] tracking-[0.22em] text-aqua-300 uppercase">Positioning statement</p>
              <p className="mt-4 font-display text-[clamp(1.35rem,3.2vw,2.1rem)] leading-[1.14] font-extrabold tracking-[-0.02em] text-paper">
                “{positioning}”
              </p>
              <div className="mt-7 border-t border-[var(--edge)] pt-6">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-mono text-[10px] tracking-[0.22em] text-aqua-300 uppercase">Core offer</p>
                  <Tag status={coreOffer.status} note={coreOffer.note}>
                    Needs sign-off
                  </Tag>
                </div>
                <p className="mt-3 font-display text-[1.25rem] font-bold text-paper">{coreOffer.title}</p>
                <p className="mt-2 text-[14.5px] leading-relaxed text-mist">{coreOffer.detail}</p>
              </div>
            </div>
          </Reveal>

          <div className="grid gap-4">
            <Reveal delay={80}>
              <div className="rounded-2xl border border-lime-signal/30 bg-lime-signal/[0.06] p-6">
                <p className="font-mono text-[10px] tracking-[0.2em] text-lime-signal uppercase">Primary action</p>
                <p className="mt-3 font-display text-[1.15rem] font-bold text-paper">{primaryAction.action}</p>
                <p className="mt-2 text-[13.5px] leading-relaxed text-mist/85">{primaryAction.why}</p>
              </div>
            </Reveal>
            <Reveal delay={140}>
              <div className="rounded-2xl border border-[var(--edge)] bg-ink-900/60 p-6">
                <p className="font-mono text-[10px] tracking-[0.2em] text-mist/60 uppercase">Secondary action</p>
                <p className="mt-3 font-display text-[1.15rem] font-bold text-paper">{secondaryAction.action}</p>
                <p className="mt-2 text-[13.5px] leading-relaxed text-mist/85">{secondaryAction.why}</p>
              </div>
            </Reveal>
          </div>
        </div>
      </Block>

      {/* STAGE 1 */}
      <Block
        n="Stage 1"
        title="Business & brand audit"
        sub="Every line is labelled. Hover a tag to see the source URL or the reasoning."
      >
        <div className="overflow-hidden rounded-2xl border border-[var(--edge)]">
          <table className="w-full text-left">
            <tbody className="divide-y divide-[var(--edge)]">
              {auditFacts.map((f) => (
                <tr key={f.label} className="align-top transition-colors duration-200 hover:bg-ink-900/50">
                  <th scope="row" className="w-[30%] px-4 py-3.5 text-[12.5px] font-semibold text-mist/70 sm:px-5">
                    {f.label}
                  </th>
                  <td className="px-4 py-3.5 sm:px-5">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="text-[14px] text-paper/90">{f.value}</span>
                      <Tag status={f.status} source={f.source} note={f.note} />
                    </div>
                    {f.note && <p className="mt-1.5 max-w-2xl text-[12.5px] leading-relaxed text-mist/72">{f.note}</p>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-2xl border border-[var(--edge)] bg-ink-900/50 p-6">
              <p className="font-mono text-[10px] tracking-[0.2em] text-mist/72 uppercase">{currentHeadline.label}</p>
              <p className="mt-3 font-display text-[1.15rem] leading-snug font-bold text-paper">{currentHeadline.value}</p>
              <p className="mt-3 text-[13.5px] leading-relaxed text-mist/70">{currentHeadline.note}</p>
              <div className="mt-3">
                <Tag status={currentHeadline.status} source={currentHeadline.source} />
              </div>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <div className="h-full rounded-2xl border border-[var(--edge)] bg-ink-900/50 p-6">
              <p className="font-mono text-[10px] tracking-[0.2em] text-mist/72 uppercase">Positioning today, in one sentence</p>
              <p className="mt-3 text-[15px] leading-relaxed text-paper/90">
                A family-run, Wimbledon-based sole trader taking on regular domestic window rounds across SW London and
                the Surrey border — currently sold on being local and available rather than on any specific promise.
              </p>
            </div>
          </Reveal>
        </div>

        <h3 className="mt-10 mb-4 font-display text-[1.3rem] font-bold text-paper">
          Top 5 conversion problems, ranked by revenue impact
        </h3>
        <ol className="space-y-3">
          {siteProblems.map((p) => (
            <Reveal as="li" key={p.rank} delay={p.rank * 60}>
              <div className="flex gap-5 rounded-2xl border border-[var(--edge)] bg-ink-900/50 p-5 sm:p-6">
                <span className="font-display text-[2.2rem] leading-none font-extrabold text-brick-500/45">
                  {p.rank}
                </span>
                <div>
                  <div className="flex flex-wrap items-baseline gap-3">
                    <h4 className="font-display text-[1.1rem] font-bold text-paper">{p.title}</h4>
                    <span className="font-mono text-[9.5px] tracking-[0.16em] text-amber-signal uppercase">
                      {p.impact}
                    </span>
                  </div>
                  <p className="mt-2 text-[14px] leading-relaxed text-mist/80">{p.body}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
      </Block>

      {/* STAGE 2 */}
      <Block
        n="Stage 2"
        title="Competitor analysis"
        sub="Chosen from “window cleaning London”, “gutter cleaning London” and “window cleaner Wimbledon / Raynes Park / New Malden” searches, plus the firms already running doorway pages for the client's own postcodes. Review counts are as published by each firm — self-reported figures are marked."
      >
        <div className="space-y-4">
          {competitors.map((c, i) => (
            <Reveal key={c.name} delay={i * 70}>
              <article className="rounded-2xl border border-[var(--edge)] bg-ink-900/50 p-6 transition-colors duration-300 hover:border-aqua-400/35 sm:p-7">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <h3 className="font-display text-[1.3rem] font-extrabold text-paper">{c.name}</h3>
                    <a
                      href={c.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline-grow mt-1 inline-block break-all font-mono text-[11px] text-aqua-300"
                    >
                      {c.url}
                    </a>
                  </div>
                  <span className="rounded-full border border-amber-signal/40 bg-amber-signal/10 px-3 py-1 font-mono text-[10px] tracking-[0.12em] text-amber-signal uppercase">
                    {c.proof}
                  </span>
                </div>

                <dl className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {[
                    ["Headline / offer", c.headline],
                    ["Primary CTA", c.cta],
                    ["Pricing transparency", c.pricing],
                    ["Guarantee", c.guarantee],
                    ["Standout strength", c.strength],
                    ["Why chosen", c.chosen],
                  ].map(([k, v]) => (
                    <div key={k}>
                      <dt className="font-mono text-[9.5px] tracking-[0.16em] text-mist/68 uppercase">{k}</dt>
                      <dd className="mt-1 text-[13.5px] leading-relaxed text-paper/85">{v}</dd>
                    </div>
                  ))}
                </dl>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-10 grid gap-4 lg:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-2xl border border-brick-400/30 bg-brick-500/[0.07] p-6">
              <p className="font-mono text-[10px] tracking-[0.2em] text-brick-400 uppercase">
                Pain points mined from 1–3★ reviews
              </p>
              <ul className="mt-4 space-y-4">
                {painPoints.map((p) => (
                  <li key={p.id}>
                    <p className="font-display text-[1rem] font-bold text-paper">{p.theme}</p>
                    <p className="mt-1 text-[13.5px] leading-relaxed text-mist/80 italic">“{p.quote}”</p>
                    <p className="mt-1 font-mono text-[9.5px] tracking-[0.12em] text-mist/64 uppercase">{p.source}</p>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={90}>
            <div className="h-full rounded-2xl border border-lime-signal/30 bg-lime-signal/[0.06] p-6">
              <p className="font-mono text-[10px] tracking-[0.2em] text-lime-signal uppercase">
                What 4–5★ reviews actually value
              </p>
              <ul className="mt-4 space-y-3.5">
                {valueLanguage.map((v) => (
                  <li key={v.phrase}>
                    <p className="text-[13.5px] leading-relaxed text-paper/90">{v.phrase}</p>
                    <p className="mt-1 font-mono text-[9.5px] tracking-[0.12em] text-lime-signal/60 uppercase">
                      {v.source}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </Block>

      {/* STAGE 3 */}
      <Block
        n="Stage 3"
        title="Gaps & positioning"
        sub="Blunt version first, then the openings."
      >
        <div className="grid gap-4 lg:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-2xl border border-[var(--edge)] bg-ink-900/50 p-6 sm:p-7">
              <p className="font-mono text-[10px] tracking-[0.2em] text-brick-400 uppercase">Weaknesses, ranked</p>
              <ol className="mt-4 space-y-3">
                {weaknesses.map((w) => (
                  <li key={w.rank} className="flex gap-3.5 text-[14px] leading-relaxed text-mist/85">
                    <span className="font-mono text-[12px] text-brick-400">{String(w.rank).padStart(2, "0")}</span>
                    {w.text}
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
          <Reveal delay={90}>
            <div className="h-full rounded-2xl border border-aqua-400/30 bg-aqua-400/[0.06] p-6 sm:p-7">
              <p className="font-mono text-[10px] tracking-[0.2em] text-aqua-300 uppercase">Unclaimed positions</p>
              <ul className="mt-4 space-y-5">
                {unclaimed.map((u) => (
                  <li key={u.position}>
                    <p className="font-display text-[1.05rem] font-bold text-paper">{u.position}</p>
                    <p className="mt-1.5 text-[13.5px] leading-relaxed text-mist/80">{u.why}</p>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        <Reveal delay={60}>
          <div className="mt-4 rounded-2xl border border-lime-signal/30 bg-ink-900/50 p-6 sm:p-7">
            <div className="flex flex-wrap items-center gap-3">
              <Icon.shield className="h-5 w-5 text-lime-signal" />
              <p className="font-mono text-[10px] tracking-[0.2em] text-lime-signal uppercase">
                Risk reversal — {guarantee.title}
              </p>
              <Tag status={guarantee.status} note={guarantee.note} />
            </div>
            <p className="mt-4 text-[15px] leading-relaxed text-mist">{guarantee.lines.join(" ")}</p>
            <p className="mt-3 text-[13px] text-mist/60">
              Justification: the loudest recurring complaint across every platform mined was a clean that was not right
              and nobody coming back to fix it. A 48-hour re-clean costs one revisit and answers the objection directly.
              No competitor in Stage 2 offers one.
            </p>
          </div>
        </Reveal>
      </Block>

      {/* UNKNOWNS */}
      <Block
        n="Checkpoint"
        title="Everything the owner must supply"
        sub="These are the only things standing between this page and launch. Nothing here has been guessed or filled in with invented detail."
      >
        <ul className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {unknowns.map((u, i) => (
            <Reveal as="li" key={u.label} delay={i * 50}>
              <div className="ph-hatch h-full rounded-xl border border-dashed border-brick-400/45 bg-brick-500/[0.06] p-5">
                <p className="font-display text-[1.02rem] font-bold text-paper">{u.label}</p>
                <p className="mt-1.5 text-[13px] leading-relaxed text-mist/75">{u.value}</p>
                {u.note && <p className="mt-2 text-[12px] leading-relaxed text-brick-400/80">{u.note}</p>}
              </div>
            </Reveal>
          ))}
        </ul>
      </Block>

      {/* CHECKLIST */}
      <Block
        n="Deliverable 3"
        title="Pre-launch checklist"
        sub="Tick these off as they land. Your progress is saved in this browser."
      >
        <ChecklistBlock />
      </Block>

      {/* A/B TESTS */}
      <Block
        n="Deliverable 4"
        title="A/B test plan"
        sub="Three tests, ranked by expected impact. Run one at a time — with this traffic volume, overlapping tests will not reach significance."
      >
        <div className="space-y-4">
          {abTests.map((t) => (
            <Reveal key={t.rank} delay={t.rank * 70}>
              <article className="rounded-2xl border border-[var(--edge)] bg-ink-900/50 p-6 sm:p-7">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-aqua-400 font-mono text-[12px] font-bold text-ink-950">
                    {t.rank}
                  </span>
                  <h3 className="font-display text-[1.2rem] font-extrabold text-paper">{t.name}</h3>
                  <span className="rounded-full border border-lime-signal/40 bg-lime-signal/10 px-3 py-1 font-mono text-[9.5px] tracking-[0.14em] text-lime-signal uppercase">
                    {t.impact} impact
                  </span>
                </div>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-[var(--edge)] bg-ink-950/60 p-4">
                    <p className="font-mono text-[9.5px] tracking-[0.16em] text-mist/68 uppercase">Variant A (control)</p>
                    <p className="mt-1.5 text-[13.5px] text-paper/90">{t.a}</p>
                  </div>
                  <div className="rounded-xl border border-aqua-400/30 bg-aqua-400/[0.07] p-4">
                    <p className="font-mono text-[9.5px] tracking-[0.16em] text-aqua-300 uppercase">Variant B</p>
                    <p className="mt-1.5 text-[13.5px] text-paper/90">{t.b}</p>
                  </div>
                </div>
                <dl className="mt-5 grid gap-4 sm:grid-cols-3">
                  <div className="sm:col-span-1">
                    <dt className="font-mono text-[9.5px] tracking-[0.16em] text-mist/68 uppercase">Metric</dt>
                    <dd className="mt-1 text-[13.5px] text-paper/85">{t.metric}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[9.5px] tracking-[0.16em] text-mist/68 uppercase">Run for</dt>
                    <dd className="mt-1 text-[13.5px] text-paper/85">{t.runtime}</dd>
                  </div>
                  <div className="sm:col-span-3">
                    <dt className="font-mono text-[9.5px] tracking-[0.16em] text-mist/68 uppercase">Hypothesis</dt>
                    <dd className="mt-1 text-[13.5px] leading-relaxed text-paper/85">{t.hypothesis}</dd>
                  </div>
                </dl>
              </article>
            </Reveal>
          ))}
        </div>
      </Block>

      {/* TRACKING */}
      <Block
        n="Deliverable 5"
        title="Tracking plan & benchmarks"
        sub="Events are already firing on the live page — the stream below is real, not a mock-up."
      >
        <div className="grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
          <Reveal>
            <div className="overflow-hidden rounded-2xl border border-[var(--edge)]">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-ink-900/70">
                    <th className="px-4 py-3 font-mono text-[9.5px] tracking-[0.16em] text-mist/70 uppercase">Event</th>
                    <th className="px-4 py-3 font-mono text-[9.5px] tracking-[0.16em] text-mist/70 uppercase">Fires when</th>
                    <th className="hidden px-4 py-3 font-mono text-[9.5px] tracking-[0.16em] text-mist/70 uppercase sm:table-cell">
                      Priority
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--edge)]">
                  {trackingEvents.map((e) => (
                    <tr key={e.event} className="align-top transition-colors duration-200 hover:bg-ink-900/50">
                      <td className="px-4 py-3">
                        <span className="font-mono text-[12.5px] text-aqua-300">{e.event}</span>
                        <span className="mt-0.5 block font-mono text-[10.5px] text-mist/68">{e.params}</span>
                      </td>
                      <td className="px-4 py-3 text-[13px] text-paper/85">{e.trigger}</td>
                      <td className="hidden px-4 py-3 sm:table-cell">
                        <span
                          className={`font-mono text-[9.5px] tracking-[0.14em] uppercase ${
                            e.priority.startsWith("Primary")
                              ? "text-lime-signal"
                              : e.priority === "Secondary"
                                ? "text-amber-signal"
                                : "text-mist/70"
                          }`}
                        >
                          {e.priority}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
          <Reveal delay={90}>
            <EventStream />
          </Reveal>
        </div>

        <Reveal delay={60}>
          <div className="mt-4 rounded-2xl border border-[var(--edge)] bg-ink-900/50 p-6 sm:p-7">
            <div className="flex flex-wrap items-center gap-3">
              <Icon.chart className="h-5 w-5 text-aqua-300" />
              <h3 className="font-display text-[1.15rem] font-bold text-paper">
                Conversion-rate benchmarks for a page like this
              </h3>
            </div>
            <p className="mt-2 max-w-3xl text-[13.5px] leading-relaxed text-mist/70">
              Published figures, each labelled with its source. Read the “Roofing &amp; gutters” bar as the realistic
              floor for gutter-led ad traffic and the home-services average as the target. Anything above 9% on cold
              paid traffic would be a strong result for a single-trade local page.
            </p>
            <div className="mt-6">
              <BenchmarkChart />
            </div>
            <p className="mt-5 font-mono text-[10.5px] leading-relaxed tracking-[0.06em] text-mist/68">
              Sources: LocaliQ / WordStream 2025 home-services category data (3.70% roofing &amp; gutters, 7.33% home
              services average, 17.65% cleaning &amp; maid, 5.84% home &amp; home improvement) · Unbounce 2024
              Conversion Benchmark Report (6.7% median, 17.6% top quartile) · the 9% target is our estimate for this
              page, not a published figure.
            </p>
          </div>
        </Reveal>
      </Block>

      {/* DELIVERABLE 1 */}
      <Block
        n="Deliverable 1"
        title="The HTML file"
        sub="A dependency-free version of this landing page: semantic HTML, inline CSS, about 40 lines of vanilla JS, no frameworks, no external requests. Host it anywhere."
      >
        <div className="grid gap-4 lg:grid-cols-[1fr_auto] lg:items-center">
          <Reveal>
            <ul className="space-y-2 text-[14px] text-mist/85">
              {[
                "Mobile-first, single file, opens with no build step",
                "LocalBusiness JSON-LD built from verified data only — no invented rating",
                "Meta title and description targeting “window cleaning in Wimbledon / south west London”",
                "Sticky mobile call + quote bar, 4-field form, click-to-call everywhere",
                "Every placeholder marked in an HTML comment block at the top of the file",
                "prefers-reduced-motion respected; WCAG AA contrast on all text pairings",
              ].map((t) => (
                <li key={t} className="flex gap-3">
                  <Icon.check className="mt-0.5 h-4 w-4 shrink-0 text-aqua-400" />
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={90}>
            <button
              type="button"
              onClick={() => {
                downloadStandalone();
                track("download_standalone_html", { location: "deliverable_1" });
              }}
              className="sheen focus-ring relative inline-flex items-center gap-2 overflow-hidden rounded-xl bg-aqua-400 px-7 py-4 text-[15px] font-bold text-ink-950 transition-transform duration-300 hover:scale-[1.02]"
            >
              <Icon.doc className="h-5 w-5" />
              Download the HTML file
            </button>
          </Reveal>
        </div>
      </Block>

      {/* SOURCES */}
      <Block n="Appendix" title="Every source used" sub="Nothing on the page or in this brief comes from anywhere else.">
        <ul className="grid gap-2.5 md:grid-cols-2">
          {sources.map((s, i) => (
            <Reveal as="li" key={s.url + i} delay={i * 40}>
              <a
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="lift block h-full rounded-xl border border-[var(--edge)] bg-ink-900/50 p-4 hover:border-aqua-400/45"
              >
                <p className="text-[13.5px] leading-snug text-paper/90">{s.label}</p>
                <p className="mt-1.5 break-all font-mono text-[10.5px] text-aqua-300/80">{s.url}</p>
              </a>
            </Reveal>
          ))}
        </ul>

        <Reveal delay={120}>
          <div className="mt-8 flex flex-wrap items-center gap-4 rounded-2xl border border-[var(--edge)] bg-ink-900/50 p-6">
            <LogoMark size={40} />
            <div className="mr-auto">
              <p className="font-display text-[1.05rem] font-bold text-paper">Ready when you are.</p>
              <p className="text-[13.5px] text-mist/70">
                Questions on any of this? {business.phoneDisplay} · {business.email}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="focus-ring rounded-xl bg-aqua-400 px-6 py-3 text-[14px] font-bold text-ink-950 transition-transform duration-300 hover:scale-[1.02]"
            >
              Back to the landing page
            </button>
          </div>
        </Reveal>
      </Block>
    </div>
  );
}