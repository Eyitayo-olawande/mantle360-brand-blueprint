// Analytics-ready event hook. Connect a provider (GA4, Plausible, ...) here once chosen.
type Props = Record<string, string | number | boolean>;

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

export function track(event: string, props: Props) {
  if (typeof window === "undefined") return;
  window.dataLayer?.push({ event, ...props });
  if (import.meta.env.DEV) console.debug("[track]", event, props);
}
