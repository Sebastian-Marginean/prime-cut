// Cookie consent + Microsoft Clarity (heatmaps and recordings).
// Clarity is not downloaded at all until the visitor accepts.
import { site } from "@/lib/site";

const CLARITY_ID = "zsot9rp0cr";
const KEY = "pc-consent";
const EVENT = "pc-consent-change";
// Ask again after 6 months.
const MAX_AGE_MS = 182 * 24 * 60 * 60 * 1000;

export type Consent = "granted" | "denied";
type Clarity = ((...args: unknown[]) => void) & { q?: unknown[] };
declare global {
  interface Window {
    clarity?: Clarity;
  }
}

// Used when localStorage is blocked, so the banner can still be dismissed.
let memory: Consent | null = null;

export function readConsent(): Consent | null {
  try {
    const { value, at } = JSON.parse(localStorage.getItem(KEY) ?? "{}");
    if ((value === "granted" || value === "denied") && Date.now() - at < MAX_AGE_MS) return value;
    return memory;
  } catch {
    return memory;
  }
}

export function saveConsent(value: Consent) {
  memory = value;
  try {
    localStorage.setItem(KEY, JSON.stringify({ value, at: Date.now() }));
  } catch {}
  window.dispatchEvent(new Event(EVENT));
}

export function subscribeConsent(cb: () => void) {
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", cb); // another tab
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}

/** Fired by the "Preferințe cookies" button in the footer. */
export const OPEN_SETTINGS_EVENT = "pc-cookie-settings";

export function startClarity() {
  // Only on the real site, so local previews don't end up in the statistics.
  if (window.clarity || location.hostname !== new URL(site.url).hostname) return;
  const queue: Clarity = (...args) => void (queue.q ??= []).push(args);
  window.clarity = queue;
  queue("consentv2", { ad_Storage: "denied", analytics_Storage: "granted" });
  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.clarity.ms/tag/${CLARITY_ID}`;
  document.head.append(s);
}

/** Removes Clarity's cookies. If it was running, reloads the page to stop it. */
export function stopClarity() {
  const host = location.hostname;
  for (const name of ["_clck", "_clsk"])
    for (const domain of ["", `; domain=${host}`, `; domain=.${host}`])
      document.cookie = `${name}=; path=/; max-age=0${domain}`;
  if (window.clarity) {
    window.clarity("consent", false);
    location.reload();
  }
}
