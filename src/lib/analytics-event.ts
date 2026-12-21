// Validation for first-party analytics events. The endpoint accepts a small fixed set of events with
// short, simple properties, so it cannot be used to write arbitrary text into the server log.

export const ANALYTICS_EVENTS = ["page_view", "cta_click", "contact_click", "demo_request_submitted", "readiness_completed"] as const;

export type AnalyticsEvent = {
  event: (typeof ANALYTICS_EVENTS)[number];
  path: string;
  ref?: string;
  props: Record<string, string | number | boolean>;
};

const MAX_BODY = 2048;
const MAX_PROPS = 8;

export function parseAnalyticsEvent(raw: string): AnalyticsEvent | null {
  if (raw.length === 0 || raw.length > MAX_BODY) return null;
  let data: unknown;
  try {
    data = JSON.parse(raw);
  } catch {
    return null;
  }
  if (typeof data !== "object" || data === null) return null;
  const { event, path, ref, props } = data as Record<string, unknown>;

  if (typeof event !== "string" || !(ANALYTICS_EVENTS as readonly string[]).includes(event)) return null;
  // Path only: no query string or fragment, which can carry personal data.
  if (typeof path !== "string" || !/^\/[A-Za-z0-9\-._~/%$]{0,119}$/.test(path)) return null;

  const clean: Record<string, string | number | boolean> = {};
  if (props !== undefined) {
    if (typeof props !== "object" || props === null || Array.isArray(props)) return null;
    const entries = Object.entries(props as Record<string, unknown>);
    if (entries.length > MAX_PROPS) return null;
    for (const [key, value] of entries) {
      if (!/^[a-z_]{1,24}$/.test(key)) return null;
      if (typeof value === "string") {
        if (value.length > 80 || /[\u0000-\u001f]/.test(value)) return null;
        clean[key] = value;
      } else if (typeof value === "number" && Number.isFinite(value)) {
        clean[key] = value;
      } else if (typeof value === "boolean") {
        clean[key] = value;
      } else {
        return null;
      }
    }
  }

  const result: AnalyticsEvent = { event: event as AnalyticsEvent["event"], path, props: clean };
  if (ref !== undefined) {
    if (typeof ref !== "string" || !/^[a-z0-9.-]{1,80}$/i.test(ref)) return null;
    result.ref = ref;
  }
  return result;
}
