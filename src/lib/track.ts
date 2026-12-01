export type TrackedEvent = {
  id: number;
  name: string;
  params: Record<string, string>;
  at: number;
};

type Listener = (events: TrackedEvent[]) => void;

const events: TrackedEvent[] = [];
const listeners = new Set<Listener>();
let seq = 0;

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

/**
 * Fires a page event. Pushes to window.dataLayer (so a GA4 / Google Ads tag can
 * pick it up unchanged) and to the in-page event stream used by the tracking plan.
 */
export function track(name: string, params: Record<string, string> = {}) {
  const evt: TrackedEvent = { id: ++seq, name, params, at: Date.now() };
  events.unshift(evt);
  if (events.length > 40) events.pop();
  try {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: name, ...params });
  } catch {
    /* no-op */
  }
  listeners.forEach((l) => l([...events]));
}

export function subscribe(l: Listener) {
  listeners.add(l);
  l([...events]);
  return () => {
    listeners.delete(l);
  };
}

/* ---------------- lead store (browser only until the form is wired) ---------------- */

export interface Lead {
  id: string;
  name: string;
  phone: string;
  postcode: string;
  service: string;
  at: number;
}

const KEY = "lwc.leads.v1";

export function loadLeads(): Lead[] {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Lead[]) : [];
  } catch {
    return [];
  }
}

export function saveLead(lead: Lead): Lead[] {
  const next = [lead, ...loadLeads()].slice(0, 12);
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* storage blocked — lead still shows in-session */
  }
  return next;
}

export function removeLead(id: string): Lead[] {
  const next = loadLeads().filter((l) => l.id !== id);
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* no-op */
  }
  return next;
}

/* ---------------- postcode coverage ---------------- */

export function outwardCode(input: string): string {
  const cleaned = input.toUpperCase().replace(/[^A-Z0-9]/g, "");
  // Full postcode with or without the space: outward is greedy, inward is always digit + 2 letters.
  const full = cleaned.match(/^([A-Z]{1,2}\d{1,2}[A-Z]?)(\d[A-Z]{2})$/);
  if (full) return full[1];
  const partial = cleaned.match(/^([A-Z]{1,2}\d{1,2}[A-Z]?)$/);
  if (partial) return partial[1];
  const lead = cleaned.match(/^([A-Z]{1,2}\d{1,2})/);
  return lead ? lead[1] : cleaned;
}

export type Coverage = "core" | "edge" | "outside" | "invalid";

export function checkCoverage(input: string, core: string[], edge: string[]): { result: Coverage; code: string } {
  const raw = input.trim().toUpperCase().replace(/\s+/g, "");
  if (raw.length < 2) return { result: "invalid", code: "" };
  const outward = outwardCode(raw);
  if (!/^[A-Z]{1,2}\d{1,2}[A-Z]?$/.test(outward)) return { result: "invalid", code: raw };
  const district = outward.replace(/[A-Z]$/, ""); // SW1A -> SW1
  const hit = (list: string[]) => list.includes(outward) || list.includes(district);
  if (hit(core)) return { result: "core", code: district };
  if (hit(edge)) return { result: "edge", code: district };
  return { result: "outside", code: district };
}