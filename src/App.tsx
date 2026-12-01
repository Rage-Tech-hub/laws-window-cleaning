import { useCallback, useEffect, useState } from "react";
import Header, { StickyBar } from "./components/Header";
import Hero from "./components/Hero";
import {
  HowSection,
  OfferStrip,
  PainSection,
  ProofSection,
  ServicesSection,
  StandardSection,
  WhySection,
} from "./components/Sections";
import { CoverageSection, FaqSection, FinalCta, QuoteSection } from "./components/Closing";
import Brief from "./components/Brief";
import { LabelCtx } from "./components/primitives";
import { track } from "./lib/track";

function ScrollProgress() {
  const [p, setP] = useState(0);
  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        const h = document.documentElement.scrollHeight - window.innerHeight;
        setP(h > 0 ? Math.min(1, window.scrollY / h) : 0);
        raf = 0;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <div className="fixed inset-x-0 top-0 z-[60] h-[3px] bg-transparent" aria-hidden="true">
      <div
        className="h-full origin-left bg-gradient-to-r from-aqua-400 via-lime-signal to-amber-signal"
        style={{ transform: `scaleX(${p})`, transition: "transform 90ms linear" }}
      />
    </div>
  );
}

export default function App() {
  const [labels, setLabels] = useState(true);
  const [view, setView] = useState<"page" | "brief">(() =>
    typeof window !== "undefined" && window.location.hash === "#brief" ? "brief" : "page"
  );

  useEffect(() => {
    try {
      const stored = localStorage.getItem("lwc.labels");
      if (stored !== null) setLabels(stored === "1");
    } catch {
      /* ignore */
    }
  }, []);

  const toggle = useCallback(() => {
    setLabels((v) => {
      const next = !v;
      try {
        localStorage.setItem("lwc.labels", next ? "1" : "0");
      } catch {
        /* ignore */
      }
      return next;
    });
  }, []);

  const openBrief = useCallback(() => {
    setView("brief");
    track("open_strategy_brief", {});
    if (window.location.hash !== "#brief") window.history.pushState(null, "", "#brief");
  }, []);

  const closeBrief = useCallback(() => {
    setView("page");
    if (window.location.hash === "#brief") window.history.pushState(null, "", " ");
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  useEffect(() => {
    const onPop = () => setView(window.location.hash === "#brief" ? "brief" : "page");
    window.addEventListener("popstate", onPop);
    window.addEventListener("hashchange", onPop);
    return () => {
      window.removeEventListener("popstate", onPop);
      window.removeEventListener("hashchange", onPop);
    };
  }, []);

  useEffect(() => {
    const marks = [25, 50, 75, 100];
    const hit = new Set<number>();
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      if (h <= 0) return;
      const pct = (window.scrollY / h) * 100;
      marks.forEach((m) => {
        if (pct >= m && !hit.has(m)) {
          hit.add(m);
          track(m === 75 ? "scroll_75" : `scroll_${m}`, {});
        }
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [view]);

  return (
    <LabelCtx.Provider value={{ on: labels, toggle }}>
      <div className="grain relative min-h-screen bg-ink-950">
        <ScrollProgress />
        <a
          href="#quote"
          className="focus-ring sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[70] focus:rounded-lg focus:bg-aqua-400 focus:px-4 focus:py-2 focus:font-bold focus:text-ink-950"
        >
          Skip to the quote form
        </a>

        {view === "brief" ? (
          <Brief onClose={closeBrief} />
        ) : (
          <>
            <Header onOpenBrief={openBrief} />
            <main>
              <Hero />
              <OfferStrip />
              <PainSection />
              <ServicesSection />
              <StandardSection />
              <ProofSection />
              <WhySection />
              <HowSection />
              <CoverageSection />
              <FaqSection />
              <QuoteSection />
            </main>
            <FinalCta onOpenBrief={openBrief} />
            <StickyBar />
          </>
        )}
      </div>
    </LabelCtx.Provider>
  );
}