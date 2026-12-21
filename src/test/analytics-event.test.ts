import { describe, expect, it } from "vitest";
import { parseAnalyticsEvent } from "@/lib/analytics-event";

const ok = (o: unknown) => parseAnalyticsEvent(JSON.stringify(o));

describe("parseAnalyticsEvent", () => {
  it("accepts a page view with a path and referrer host", () => {
    expect(ok({ event: "page_view", path: "/platform/knowledge", ref: "www.google.com", props: {} })).toEqual({
      event: "page_view",
      path: "/platform/knowledge",
      ref: "www.google.com",
      props: {},
    });
  });

  it("accepts simple string, number and boolean properties", () => {
    expect(ok({ event: "cta_click", path: "/", props: { location: "cta-after-product", n: 2, flag: true } })?.props).toEqual({
      location: "cta-after-product",
      n: 2,
      flag: true,
    });
  });

  it("accepts contact clicks", () => {
    expect(ok({ event: "contact_click", path: "/demo", props: { method: "phone", location: "demo-page" } })?.event).toBe("contact_click");
  });

  it("rejects unknown events, query strings and bad shapes", () => {
    expect(ok({ event: "anything_else", path: "/" })).toBeNull();
    expect(ok({ event: "page_view", path: "/demo?email=a@b.co" })).toBeNull();
    expect(ok({ event: "page_view", path: "demo" })).toBeNull();
    expect(ok({ event: "page_view", path: "/", props: [] })).toBeNull();
    expect(ok({ event: "page_view", path: "/", props: { Bad: "x" } })).toBeNull();
    expect(ok({ event: "page_view", path: "/", props: { a: { nested: 1 } } })).toBeNull();
    expect(ok({ event: "page_view", path: "/", ref: "bad host/with slash" })).toBeNull();
    expect(parseAnalyticsEvent("not json")).toBeNull();
    expect(parseAnalyticsEvent("")).toBeNull();
    expect(parseAnalyticsEvent("x".repeat(3000))).toBeNull();
  });

  it("rejects long values and control characters, so log lines cannot be forged", () => {
    expect(ok({ event: "cta_click", path: "/", props: { label: "x".repeat(81) } })).toBeNull();
    expect(ok({ event: "cta_click", path: "/", props: { label: "a\nb" } })).toBeNull();
  });
});
