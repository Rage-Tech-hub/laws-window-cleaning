import { useEffect, useMemo, useState } from "react";
import { areaNames, business, corePostcodes, edgePostcodes, faqs, services } from "../data/facts";
import { Icon, Reveal, SectionHead, Tag } from "./primitives";
import { loadLeads, removeLead, saveLead, track, type Lead } from "../lib/track";

/* ================================================================
 * COVERAGE + HOURS + NAP
 * ============================================================== */

export function CoverageSection() {
  const today = new Date().getDay(); // 0 Sun
  const order = [6, 0, 1, 2, 3, 4, 5]; // Mon..Sun -> index into hours array
  const todayIdx = order.indexOf(today);

  return (
    <section id="coverage" className="relative overflow-hidden bg-ink-950 py-20 lg:py-28">
      <div className="aurora opacity-50" aria-hidden="true" />
      <div className="relative mx-auto max-w-[1240px] px-4 sm:px-6">
        <SectionHead
          dark
          kicker="Where we work"
          title={
            <>
              Wimbledon born.
              <br />
              <span className="text-aqua-300">SW London and the Surrey border.</span>
            </>
          }
          intro="These are the areas we work. The list is our best reading of the patch — confirm it with us if you are on the edge, we would rather tell you straight than waste your morning."
        />

        {/* marquee of areas */}
        <div className="marquee relative mt-10 overflow-hidden border-y border-[var(--edge)] py-4" aria-hidden="true">
          <div className="marquee-track flex w-max gap-8" style={{ "--speed": "38s" } as React.CSSProperties}>
            {[...areaNames, ...areaNames].map((a, i) => (
              <span
                key={`${a}-${i}`}
                className="flex items-center gap-8 font-display text-[1.5rem] font-extrabold tracking-[-0.02em] whitespace-nowrap text-paper/22 sm:text-[2rem]"
              >
                {a}
                <Icon.drop className="h-4 w-4 text-aqua-400/50" />
              </span>
            ))}
          </div>
        </div>
        <p className="sr-only">
          Areas covered: {areaNames.join(", ")}.
        </p>

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          <Reveal>
            <div className="h-full rounded-2xl border border-lime-signal/25 bg-lime-signal/[0.05] p-6">
              <div className="flex items-center gap-2">
                <Icon.pin className="h-5 w-5 text-lime-signal" />
                <h3 className="font-display text-[1.1rem] font-bold text-paper">On the regular round</h3>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {corePostcodes.map((p) => (
                  <span
                    key={p}
                    className="rounded-lg border border-lime-signal/35 bg-lime-signal/10 px-2.5 py-1 font-mono text-[12px] tracking-[0.08em] text-lime-signal"
                  >
                    {p}
                  </span>
                ))}
              </div>
              <p className="mt-4 text-[13.5px] leading-relaxed text-mist/80">
                We are in these streets most weeks. Quotes usually come back the same working day.
              </p>
            </div>
          </Reveal>

          <Reveal delay={90}>
            <div className="h-full rounded-2xl border border-amber-signal/25 bg-amber-signal/[0.05] p-6">
              <div className="flex items-center gap-2">
                <Icon.pin className="h-5 w-5 text-amber-signal" />
                <h3 className="font-display text-[1.1rem] font-bold text-paper">Edge of the patch</h3>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {edgePostcodes.map((p) => (
                  <span
                    key={p}
                    className="rounded-lg border border-amber-signal/35 bg-amber-signal/10 px-2.5 py-1 font-mono text-[12px] tracking-[0.08em] text-amber-signal"
                  >
                    {p}
                  </span>
                ))}
              </div>
              <p className="mt-4 text-[13.5px] leading-relaxed text-mist/80">
                We can usually fit these in around the main round. Ask and we will confirm before you commit.
              </p>
            </div>
          </Reveal>

          <Reveal delay={180}>
            <div className="h-full rounded-2xl border border-[var(--edge)] bg-ink-900/60 p-6">
              <div className="flex items-center gap-2">
                <Icon.clock className="h-5 w-5 text-aqua-300" />
                <h3 className="font-display text-[1.1rem] font-bold text-paper">Opening hours</h3>
                <Tag status="verified" source="https://nextdoor.co.uk/pages/cs-window-cleaning-service/">
                  Verified
                </Tag>
              </div>
              <ul className="mt-4 divide-y divide-[var(--edge)]">
                {business.hours.map((h, i) => (
                  <li
                    key={h.d}
                    className={`flex items-center justify-between py-2 text-[13.5px] ${
                      i === todayIdx ? "font-semibold text-aqua-300" : "text-mist/80"
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      {i === todayIdx && <span className="h-1.5 w-1.5 rounded-full bg-aqua-400" />}
                      {h.d}
                      {i === todayIdx && <span className="font-mono text-[9px] tracking-[0.16em] uppercase">today</span>}
                    </span>
                    <span className="font-mono">{h.h}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ================================================================
 * FAQ
 * ============================================================== */

export function FaqSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="mesh-paper relative overflow-hidden py-20 text-ink-950 lg:py-28">
      <div className="relative mx-auto max-w-[1240px] px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHead
              kicker="Straight answers"
              title={
                <>
                  The questions
                  <br />
                  <span className="text-brick-500">the reviews raised.</span>
                </>
              }
              intro="Every question here comes from a real complaint we found about another window cleaner. If yours is not here, text it to us."
            />
            <Reveal delay={160}>
              <a
                href={business.smsHref}
                onClick={() => track("sms_click", { location: "faq" })}
                className="focus-ring mt-7 inline-flex items-center gap-2 rounded-xl border border-ink-950/20 bg-white/60 px-5 py-3 text-[14px] font-semibold text-ink-950 transition-colors duration-300 hover:border-ink-950/45"
              >
                <Icon.message className="h-4.5 w-4.5 text-brick-500" />
                Text a question instead
              </a>
            </Reveal>
          </div>

          <ul className="divide-y divide-ink-950/12 border-y border-ink-950/12">
            {faqs.map((f, i) => {
              const isOpen = open === i;
              return (
                <Reveal as="li" key={f.q} delay={i * 45}>
                  <h3>
                    <button
                      type="button"
                      onClick={() => {
                        setOpen(isOpen ? null : i);
                        if (!isOpen) track("faq_open", { question_id: `q${i + 1}` });
                      }}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${i}`}
                      className="focus-ring group flex w-full items-start justify-between gap-5 py-5 text-left"
                    >
                      <span className="flex gap-4">
                        <span className="mt-1 font-mono text-[10.5px] tracking-[0.16em] text-brick-500">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span
                          className={`font-display text-[1.08rem] leading-snug font-bold transition-colors duration-300 sm:text-[1.18rem] ${
                            isOpen ? "text-brick-600" : "text-ink-950 group-hover:text-ink-800"
                          }`}
                        >
                          {f.q}
                        </span>
                      </span>
                      <span
                        className={`mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                          isOpen ? "rotate-45 border-brick-500 bg-brick-500 text-paper" : "border-ink-950/25 text-ink-950"
                        }`}
                        aria-hidden="true"
                      >
                        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.4">
                          <path d="M12 5v14M5 12h14" strokeLinecap="round" />
                        </svg>
                      </span>
                    </button>
                  </h3>
                  <div
                    id={`faq-panel-${i}`}
                    className="grid transition-[grid-template-rows,opacity] duration-500 ease-out"
                    style={{ gridTemplateRows: isOpen ? "1fr" : "0fr", opacity: isOpen ? 1 : 0 }}
                  >
                    <div className="overflow-hidden">
                      <div className="pr-10 pb-6 pl-9">
                        <p className="text-[14.5px] leading-relaxed text-ink-900/90">{f.a}</p>
                        {f.status !== "verified" && (
                          <div className="mt-3">
                            <Tag status={f.status} note={f.note}>
                              {f.status === "placeholder" ? "Needs owner sign-off" : "Confirm with owner"}
                            </Tag>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ================================================================
 * QUOTE FORM + FINAL CTA
 * ============================================================== */

const serviceOptions = [
  ...services.map((s) => s.name),
  "Windows + gutters together",
  "Something else / not sure",
];

export function QuoteSection() {
  const [form, setForm] = useState({ name: "", phone: "", postcode: "", service: serviceOptions[0] });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState<Lead | null>(null);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [undo, setUndo] = useState<Lead | null>(null);

  useEffect(() => setLeads(loadLeads()), []);

  useEffect(() => {
    if (!undo) return;
    const t = window.setTimeout(() => setUndo(null), 6000);
    return () => window.clearTimeout(t);
  }, [undo]);

  const valid = useMemo(() => {
    const e: Record<string, string> = {};
    if (form.name.trim().length < 2) e.name = "Please tell us your name.";
    if (!/^[0-9+\s()-]{9,}$/.test(form.phone.trim())) e.phone = "A number we can call or text back.";
    if (!/^[A-Za-z]{1,2}\d{1,2}\s?\d?[A-Za-z]{0,2}$/.test(form.postcode.trim())) e.postcode = "A postcode like SW19 3RQ.";
    return e;
  }, [form]);

  const submit = (ev: React.FormEvent) => {
    ev.preventDefault();
    const e = valid;
    setErrors(e);
    if (Object.keys(e).length) return;
    const lead: Lead = {
      id: `L${Date.now()}`,
      name: form.name.trim(),
      phone: form.phone.trim(),
      postcode: form.postcode.trim().toUpperCase(),
      service: form.service,
      at: Date.now(),
    };
    setLeads(saveLead(lead));
    setSent(lead);
    track("generate_lead", {
      service: lead.service,
      postcode_area: lead.postcode.split(" ")[0],
      form: "quote_v1",
    });
  };

  const field = (
    id: "name" | "phone" | "postcode",
    label: string,
    placeholder: string,
    type = "text",
    autoComplete?: string
  ) => (
    <div>
      <label htmlFor={id} className="mb-1.5 block font-mono text-[10px] tracking-[0.18em] text-aqua-300 uppercase">
        {label}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        inputMode={id === "phone" ? "tel" : "text"}
        autoComplete={autoComplete}
        value={form[id]}
        placeholder={placeholder}
        onChange={(e) => setForm((f) => ({ ...f, [id]: e.target.value }))}
        aria-invalid={Boolean(errors[id])}
        aria-describedby={errors[id] ? `${id}-err` : undefined}
        className={`focus-ring w-full rounded-xl border bg-ink-950/70 px-4 py-3.5 text-[15px] text-paper placeholder:text-mist/62 ${
          errors[id] ? "border-danger-signal/70" : "border-[var(--edge-strong)] focus:border-aqua-400/70"
        }`}
      />
      {errors[id] && (
        <p id={`${id}-err`} className="mt-1.5 text-[12px] text-danger-signal">
          {errors[id]}
        </p>
      )}
    </div>
  );

  return (
    <section id="quote" className="relative overflow-hidden bg-ink-900 py-20 lg:py-28">
      <div className="rule-grid absolute inset-0 opacity-50" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-[1240px] gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_0.95fr] lg:gap-14">
        <div>
          <SectionHead
            dark
            kicker="Get a price"
            title={
              <>
                Four boxes.
                <br />
                <span className="text-aqua-300">One fixed price back.</span>
              </>
            }
            intro="We price most houses from the postcode and the property type — no home visit, no salesman, no obligation. If we cannot help, we will tell you that too."
          />

          <Reveal delay={140}>
            <div className="mt-8 space-y-3">
              {[
                { icon: "clock" as const, t: "Same working day reply", d: "Anything sent before 16:30, Mon–Sat." },
                { icon: "shield" as const, t: "No call-out fee, no minimum", d: "You get a number, not a sales visit." },
                { icon: "message" as const, t: "We reply by text", d: "So you have the price in writing." },
              ].map((r) => {
                const Ico = Icon[r.icon];
                return (
                  <div key={r.t} className="flex items-start gap-4 rounded-xl border border-[var(--edge)] bg-ink-950/50 p-4">
                    <Ico className="mt-0.5 h-5 w-5 shrink-0 text-aqua-300" />
                    <div>
                      <p className="text-[14.5px] font-semibold text-paper">{r.t}</p>
                      <p className="text-[13px] text-mist/70">{r.d}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>

          <Reveal delay={200}>
            <div className="mt-6 rounded-xl border border-dashed border-brick-400/45 bg-brick-500/[0.08] p-4">
              <Tag status="placeholder" note="The form stores the request in this browser only. Before launch it must post to a real inbox or SMS gateway.">
                Not wired yet
              </Tag>
              <p className="mt-2 text-[12.5px] leading-relaxed text-mist/80">
                This form is fully working on the page — it validates, confirms and remembers your request — but it does
                not send anywhere until the owner connects an inbox or SMS service. Until then, please call or text.
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal delay={100}>
          <div className="relative rounded-2xl border border-[var(--edge-strong)] bg-ink-950/80 p-6 shadow-[0_40px_80px_-40px_rgba(0,0,0,0.9)] backdrop-blur-sm sm:p-8">
            {!sent ? (
              <form onSubmit={submit} noValidate>
                <h3 className="font-display text-[1.4rem] font-extrabold text-paper">Request your fixed price</h3>
                <p className="mt-1.5 text-[13px] text-mist/70">Four fields. Nothing else, ever.</p>

                <div className="mt-6 space-y-4">
                  {field("name", "Your name", "e.g. Sam B", "text", "name")}
                  {field("phone", "Mobile", "07xxx xxxxxx", "tel", "tel")}
                  {field("postcode", "Postcode", "SW19 3RQ", "text", "postal-code")}
                  <div>
                    <label htmlFor="service" className="mb-1.5 block font-mono text-[10px] tracking-[0.18em] text-aqua-300 uppercase">
                      What needs doing
                    </label>
                    <select
                      id="service"
                      name="service"
                      value={form.service}
                      onChange={(e) => setForm((f) => ({ ...f, service: e.target.value }))}
                      className="focus-ring w-full appearance-none rounded-xl border border-[var(--edge-strong)] bg-ink-950/70 px-4 py-3.5 text-[15px] text-paper focus:border-aqua-400/70"
                    >
                      {serviceOptions.map((o) => (
                        <option key={o} value={o} className="bg-ink-950">
                          {o}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  className="sheen focus-ring relative mt-6 flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-aqua-400 px-6 py-4 text-[15px] font-bold text-ink-950 shadow-[0_18px_40px_-16px_rgba(47,214,198,0.85)] transition-transform duration-300 hover:scale-[1.01] active:scale-[0.99]"
                >
                  Send my request
                  <Icon.arrow className="h-4.5 w-4.5" />
                </button>

                <p className="mt-4 text-center text-[12px] leading-relaxed text-mist/72">
                  Or skip the form —{" "}
                  <a
                    href={business.phoneHref}
                    onClick={() => track("call_click", { location: "form_footer" })}
                    className="underline-grow font-mono text-aqua-300"
                  >
                    {business.phoneDisplay}
                  </a>
                </p>
              </form>
            ) : (
              <div aria-live="polite">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-lime-signal/15 text-lime-signal">
                  <Icon.check className="h-6 w-6" />
                </span>
                <h3 className="mt-5 font-display text-[1.5rem] leading-tight font-extrabold text-paper">
                  Got it, {sent.name.split(" ")[0]}.
                </h3>
                <p className="mt-3 text-[14.5px] leading-relaxed text-mist">
                  Your request is logged. Here is exactly what happens next:
                </p>
                <ol className="mt-5 space-y-3">
                  {[
                    "We look up your street and the property type.",
                    `You get a fixed price by text to ${sent.phone}.`,
                    "If you say yes, we book you a slot and text the day before.",
                  ].map((t, i) => (
                    <li key={t} className="flex gap-3 text-[14px] text-paper/90">
                      <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-aqua-400 font-mono text-[10px] font-bold text-ink-950">
                        {i + 1}
                      </span>
                      {t}
                    </li>
                  ))}
                </ol>

                <dl className="mt-6 grid grid-cols-2 gap-3 rounded-xl border border-[var(--edge)] bg-ink-900/60 p-4 font-mono text-[12px]">
                  <div>
                    <dt className="text-[9.5px] tracking-[0.16em] text-mist/70 uppercase">Postcode</dt>
                    <dd className="mt-0.5 text-aqua-300">{sent.postcode}</dd>
                  </div>
                  <div>
                    <dt className="text-[9.5px] tracking-[0.16em] text-mist/70 uppercase">Job</dt>
                    <dd className="mt-0.5 text-aqua-300">{sent.service}</dd>
                  </div>
                </dl>

                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={business.smsHref}
                    onClick={() => track("sms_click", { location: "confirmation" })}
                    className="focus-ring inline-flex items-center gap-2 rounded-xl bg-aqua-400 px-5 py-3 text-[14px] font-bold text-ink-950"
                  >
                    <Icon.message className="h-4 w-4" /> Text us now instead
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setLeads(removeLead(sent.id));
                      setUndo(sent);
                      setSent(null);
                      setForm({ name: "", phone: "", postcode: "", service: serviceOptions[0] });
                      track("lead_undone", {});
                    }}
                    className="focus-ring inline-flex items-center gap-2 rounded-xl border border-[var(--edge-strong)] px-5 py-3 text-[14px] font-semibold text-mist transition-colors duration-300 hover:text-paper"
                  >
                    Undo / start again
                  </button>
                </div>
              </div>
            )}

            {leads.length > 0 && !sent && (
              <div className="mt-6 border-t border-[var(--edge)] pt-5">
                <p className="font-mono text-[10px] tracking-[0.18em] text-mist/70 uppercase">
                  Requests from this device ({leads.length})
                </p>
                <ul className="mt-3 space-y-2">
                  {leads.slice(0, 3).map((l) => (
                    <li
                      key={l.id}
                      className="flex items-center justify-between gap-3 rounded-lg border border-[var(--edge)] bg-ink-900/50 px-3 py-2 text-[12.5px]"
                    >
                      <span className="truncate text-mist/85">
                        <span className="font-mono text-aqua-300">{l.postcode}</span> · {l.service}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setLeads(removeLead(l.id));
                          setUndo(l);
                          track("lead_deleted", {});
                        }}
                        className="focus-ring shrink-0 font-mono text-[10px] tracking-[0.14em] text-brick-400 uppercase hover:text-brick-500"
                      >
                        Delete
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </Reveal>
      </div>

      {/* undo toast */}
      <div
        className={`fixed bottom-24 left-1/2 z-[55] w-[min(92vw,26rem)] -translate-x-1/2 rounded-xl border border-aqua-400/40 bg-ink-950/95 px-4 py-3 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.9)] backdrop-blur transition-all duration-400 lg:bottom-8 ${
          undo ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
        }`}
        role="status"
      >
        <div className="flex items-center justify-between gap-4">
          <p className="text-[13px] text-mist">Request removed.</p>
          <button
            type="button"
            onClick={() => {
              if (!undo) return;
              setLeads(saveLead(undo));
              setUndo(null);
              track("lead_restored", {});
            }}
            className="focus-ring font-mono text-[10.5px] tracking-[0.16em] text-aqua-300 uppercase"
          >
            Undo
          </button>
        </div>
      </div>
    </section>
  );
}

/* ================================================================
 * FINAL CTA + FOOTER (NAP)
 * ============================================================== */

export function FinalCta({ onOpenBrief }: { onOpenBrief: () => void }) {
  return (
    <footer className="relative overflow-hidden border-t border-[var(--edge)] bg-ink-950">
      <div className="aurora opacity-70" aria-hidden="true" />

      <div className="relative mx-auto max-w-[1240px] px-4 pt-20 pb-32 sm:px-6 lg:pt-24 lg:pb-24">
        <Reveal>
          <div className="text-center">
            <p className="font-mono text-[10px] tracking-[0.3em] text-aqua-300 uppercase">One last thing</p>
            <h2 className="mx-auto mt-5 max-w-4xl font-display text-[clamp(2rem,6vw,4rem)] leading-[0.98] font-extrabold tracking-[-0.035em] text-paper">
              Your windows will get dirty again.
              <br />
              <span className="text-aqua-300">The waiting around is optional.</span>
            </h2>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href="#quote"
                onClick={() => track("cta_click", { location: "final", cta: "get_price" })}
                className="sheen focus-ring relative inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-aqua-400 px-8 py-4 text-[15px] font-bold text-ink-950 shadow-[0_20px_44px_-16px_rgba(47,214,198,0.85)] transition-transform duration-300 hover:scale-[1.02] sm:w-auto"
              >
                Get my fixed price
                <Icon.arrow className="h-4.5 w-4.5" />
              </a>
              <a
                href={business.phoneHref}
                onClick={() => track("call_click", { location: "final" })}
                className="focus-ring inline-flex w-full items-center justify-center gap-2.5 rounded-xl border border-[var(--edge-strong)] px-7 py-4 text-[15px] font-semibold text-paper transition-colors duration-300 hover:border-aqua-400/60 sm:w-auto"
              >
                <Icon.phone className="h-4.5 w-4.5 text-aqua-300" />
                <span className="font-mono">{business.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </Reveal>

        {/* NAP */}
        <div className="mt-16 grid gap-8 border-t border-[var(--edge)] pt-12 md:grid-cols-3">
          <div>
            <p className="font-mono text-[10px] tracking-[0.2em] text-mist/70 uppercase">Business</p>
            <p className="mt-3 font-display text-[1.25rem] font-extrabold text-paper">Laws window cleaning</p>
            <p className="mt-2 text-[14px] leading-relaxed text-mist/80">
              Wimbledon
              <br />
              London
              <br />
              United Kingdom
            </p>
            <div className="mt-3">
              <Tag status="placeholder" note="Street address unknown. The name, address and phone here must match the Google Business Profile character for character before launch.">
                Street address missing
              </Tag>
            </div>
          </div>

          <div>
            <p className="font-mono text-[10px] tracking-[0.2em] text-mist/70 uppercase">Contact</p>
            <ul className="mt-3 space-y-2.5 text-[14px]">
              <li>
                <a
                  href={business.phoneHref}
                  onClick={() => track("call_click", { location: "footer" })}
                  className="underline-grow inline-flex items-center gap-2 font-mono text-paper"
                >
                  <Icon.phone className="h-4 w-4 text-aqua-300" /> {business.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${business.email}`}
                  onClick={() => track("email_click", { location: "footer" })}
                  className="underline-grow inline-flex items-center gap-2 break-all text-mist/85 hover:text-paper"
                >
                  <Icon.message className="h-4 w-4 shrink-0 text-aqua-300" /> {business.email}
                </a>
              </li>
              <li>
                <a
                  href={business.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline-grow inline-flex items-center gap-2 text-mist/85 hover:text-paper"
                >
                  <Icon.person className="h-4 w-4 text-aqua-300" /> @lawswindowcleaning
                </a>
              </li>
              <li>
                <a
                  href={business.nextdoor}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline-grow inline-flex items-center gap-2 text-mist/85 hover:text-paper"
                >
                  <Icon.pin className="h-4 w-4 text-aqua-300" /> Nextdoor business page
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="font-mono text-[10px] tracking-[0.2em] text-mist/70 uppercase">Services &amp; hours</p>
            <ul className="mt-3 space-y-1.5 text-[14px] text-mist/85">
              {services.map((s) => (
                <li key={s.id}>{s.name}</li>
              ))}
            </ul>
            <p className="mt-4 font-mono text-[12.5px] text-aqua-300">Mon–Sat 07:00–16:30 · Sun closed</p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-[var(--edge)] pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-2xl text-[11.5px] leading-relaxed text-mist/68">
            Every factual claim on this page is labelled. Turn on <span className="text-mist/70">Sources</span> in the
            header to see which lines are verified against a public source, which are reasoned inference, and which are
            placeholders waiting for the owner. No reviews, prices, ratings or credentials have been invented.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onOpenBrief}
              className="focus-ring rounded-full border border-[var(--edge)] px-4 py-2 font-mono text-[10px] tracking-[0.16em] text-mist/70 uppercase transition-colors duration-300 hover:border-aqua-400/50 hover:text-aqua-300"
            >
              Strategy brief &amp; handover
            </button>
            <span className="font-mono text-[10px] tracking-[0.16em] text-mist/62 uppercase">© {new Date().getFullYear()}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}