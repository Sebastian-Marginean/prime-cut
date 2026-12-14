"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { X } from "@phosphor-icons/react";
import {
  OPEN_SETTINGS_EVENT,
  readConsent,
  saveConsent,
  startClarity,
  stopClarity,
  subscribeConsent,
  type Consent,
} from "@/lib/consent";

// Both choices look the same on purpose: refusing must be as easy as accepting.
const choice =
  "flex-1 rounded-full border border-ember px-5 py-2.5 text-sm font-semibold text-ember transition-colors duration-300 hover:bg-ember hover:text-ink";

const textLink = "text-ember underline decoration-ember/40 underline-offset-4 transition-colors hover:decoration-ember";

export function CookieBanner() {
  // "pending" on the server and during hydration, so nothing flashes for
  // visitors who already chose.
  const consent = useSyncExternalStore<Consent | null | "pending">(subscribeConsent, readConsent, () => "pending");
  const [settings, setSettings] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  // The site waits for a choice. The exception is the privacy policy, which
  // must stay readable before choosing: there it is a small box in the corner.
  const visible = consent === null || settings;
  const onPolicy = usePathname().startsWith("/confidentialitate");
  const modal = settings || !onPolicy;

  useEffect(() => {
    const el = dialog.current;
    if (!visible || !el) return;
    if (modal) el.showModal();
    else el.setAttribute("open", ""); // show() would steal the focus
    return () => el.close();
  }, [visible, modal]);

  useEffect(() => {
    if (consent === "granted") startClarity();
    else if (consent !== "pending") stopClarity();
  }, [consent]);

  useEffect(() => {
    window.addEventListener(OPEN_SETTINGS_EVENT, openSettings);
    return () => window.removeEventListener(OPEN_SETTINGS_EVENT, openSettings);
  }, []);

  // Take keyboard and screen reader users to the preferences when they open.
  useEffect(() => {
    if (settings) title.current?.focus();
  }, [settings]);

  function openSettings() {
    setAnalytics(readConsent() === "granted");
    setSettings(true);
  }

  if (!visible) return null;

  const choose = (value: Consent) => {
    setSettings(false);
    saveConsent(value);
  };

  return (
    <dialog
      ref={dialog}
      aria-labelledby="cookies-titlu"
      // Escape (or Back on Android) only closes the preferences, never the first question.
      onCancel={(e) => {
        e.preventDefault();
        setSettings(false);
      }}
      onClose={(e) => {
        if (modal && !e.currentTarget.open) e.currentTarget.showModal();
      }}
      className={`fixed z-20 max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-2xl border border-line bg-ink-2 p-5 text-cream shadow-[0_16px_48px_rgb(0_0_0/0.6)] backdrop:bg-black/70 backdrop:backdrop-blur-sm sm:p-6 ${
        modal
          ? "m-auto w-[calc(100%-2rem)] max-w-[30rem]"
          : "inset-x-4 bottom-[max(1rem,env(safe-area-inset-bottom))] top-auto m-0 w-auto max-w-none sm:left-6 sm:right-auto sm:w-[28rem]"
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        <h2 ref={title} tabIndex={-1} id="cookies-titlu" className="font-semibold outline-none">
          {settings ? "Preferințe privind modulele cookie" : "Confidențialitatea dumneavoastră"}
        </h2>
        {settings && (
          <button
            type="button"
            onClick={() => setSettings(false)}
            aria-label="Închide fără să schimbi"
            className="-mr-2 -mt-2 grid size-9 shrink-0 place-items-center rounded-full text-muted transition-colors hover:text-cream"
          >
            <X size={16} weight="bold" />
          </button>
        )}
      </div>

      {settings ? (
        <div className="mt-4 divide-y divide-line border-y border-line">
          <Category
            name="Necesare"
            note="întotdeauna active"
            text="Asigură funcționarea corectă a site-ului: rețin preferințele dumneavoastră, formularul de contact și platoul personalizat."
            checked
            disabled
          />
          <Category
            name="Analiză"
            text="Ne ajută să înțelegem cum este utilizat site-ul și ce putem îmbunătăți. Datele sunt colectate prin Microsoft Clarity."
            checked={analytics}
            onChange={setAnalytics}
          />
        </div>
      ) : (
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Utilizăm module cookie pentru funcționarea site-ului și, cu acordul dumneavoastră, pentru analiza modului în
          care este utilizat, prin Microsoft Clarity. Vă puteți modifica opțiunile în orice moment.
        </p>
      )}

      <div className="mt-4 flex gap-3">
        <button type="button" onClick={() => choose("denied")} className={choice}>
          Refuz
        </button>
        <button type="button" onClick={() => choose("granted")} className={choice}>
          Accept
        </button>
      </div>
      {settings ? (
        <button
          type="button"
          onClick={() => choose(analytics ? "granted" : "denied")}
          className="mt-3 w-full rounded-full border border-cream/25 px-5 py-2.5 text-sm font-semibold text-cream transition-colors duration-300 hover:border-ember hover:text-ember"
        >
          Salvează alegerile
        </button>
      ) : null}
      <div className="mt-4 flex flex-wrap justify-between gap-x-6 gap-y-2 text-sm">
        {!settings && (
          <button type="button" onClick={openSettings} className={textLink}>
            Gestionează preferințele
          </button>
        )}
        <Link href="/confidentialitate/" className={textLink}>
          Politica de confidențialitate
        </Link>
      </div>
    </dialog>
  );
}

function Category({
  name,
  note,
  text,
  checked,
  disabled,
  onChange,
}: {
  name: string;
  note?: string;
  text: string;
  checked: boolean;
  disabled?: boolean;
  onChange?: (checked: boolean) => void;
}) {
  return (
    <label className={`flex gap-3 py-4 ${disabled ? "" : "cursor-pointer"}`}>
      <input
        type="checkbox"
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange?.(e.target.checked)}
        className="mt-0.5 size-5 shrink-0 accent-ember disabled:opacity-60"
      />
      <span>
        <span className="block text-sm font-semibold">
          {name} {note && <span className="font-normal text-muted">({note})</span>}
        </span>
        <span className="mt-1 block text-sm leading-relaxed text-muted">{text}</span>
      </span>
    </label>
  );
}

export function CookieSettingsButton({ className }: { className?: string }) {
  return (
    <button type="button" onClick={() => window.dispatchEvent(new Event(OPEN_SETTINGS_EVENT))} className={className}>
      Preferințe cookies
    </button>
  );
}
