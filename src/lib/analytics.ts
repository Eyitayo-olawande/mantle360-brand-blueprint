// First-party, cookieless analytics. Events are sent to our own server (/api/event), which logs
// them without an IP address, user agent or any identifier. Nothing is stored in the browser and
// no third party is contacted. Visitors who send Do Not Track or Global Privacy Control are not counted.
// To use a hosted provider instead, change the body of track() below.
type Props = Record<string, string | number | boolean>;

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

let firstPageView = true;

function optedOut(): boolean {
  const nav = navigator as Navigator & { globalPrivacyControl?: boolean };
  return nav.doNotTrack === "1" || nav.globalPrivacyControl === true;
}

function referrerHost(): string | undefined {
  if (!document.referrer) return undefined;
  try {
    const host = new URL(document.referrer).hostname;
    return host && host !== location.hostname ? host : undefined;
  } catch {
    return undefined;
  }
}

export function track(event: string, props: Props = {}) {
  if (typeof window === "undefined") return;
  window.dataLayer?.push({ event, ...props });
  if (import.meta.env.DEV) {
    console.debug("[track]", event, props);
    return;
  }
  if (optedOut()) return;

  const payload: Record<string, unknown> = { event, path: location.pathname, props };
  if (event === "page_view" && firstPageView) {
    firstPageView = false;
    const ref = referrerHost();
    if (ref) payload["ref"] = ref;
  }
  const body = JSON.stringify(payload);
  try {
    if (navigator.sendBeacon?.("/api/event", new Blob([body], { type: "application/json" }))) return;
    void fetch("/api/event", { method: "POST", body, keepalive: true, headers: { "Content-Type": "application/json" } }).catch(() => {});
  } catch {
    // Analytics must never break the page.
  }
}
