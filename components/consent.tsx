"use client";
import Script from "next/script";
import { useEffect, useSyncExternalStore } from "react";

const KEY = "ssw-analytics-consent";
const EVENT = "ssw-consent";
const read = () => { try { return localStorage.getItem(KEY) ?? "unset"; } catch { return "unset"; } };
const write = (v: string) => {
  try { if (v === "unset") localStorage.removeItem(KEY); else localStorage.setItem(KEY, v); } catch {}
  window.dispatchEvent(new Event(EVENT));
};
const subscribe = (cb: () => void) => { window.addEventListener(EVENT, cb); return () => window.removeEventListener(EVENT, cb); };

/** Analytics loads only after an explicit "Accept". Rendered only when an ID is configured. */
export function Consent({ gaId }: { gaId: string }) {
  const choice = useSyncExternalStore(subscribe, read, () => "pending");

  useEffect(() => {
    const reopen = () => { if (location.hash === "#cookie-settings") write("unset"); };
    window.addEventListener("hashchange", reopen);
    return () => window.removeEventListener("hashchange", reopen);
  }, []);

  if (choice === "granted") {
    return (
      <>
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`} strategy="afterInteractive" />
        <Script id="ga" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config',${JSON.stringify(gaId)});`}</Script>
      </>
    );
  }
  if (choice !== "unset") return null;
  return (
    <section aria-label="Cookie consent" className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-xl rounded-2xl border border-line bg-white p-5 shadow-lg">
      <p>We would like to use analytics cookies to understand which pages are useful. Nothing is set unless you accept.</p>
      <div className="mt-3 flex gap-3">
        <button type="button" className="btn-secondary" onClick={() => write("denied")}>Decline</button>
        <button type="button" className="btn-secondary" onClick={() => write("granted")}>Accept</button>
      </div>
    </section>
  );
}
