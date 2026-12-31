export type AnalyticsParams = Record<string, string | number>;

export function trackEvent(eventName: string, params?: AnalyticsParams) {
  if (typeof window === "undefined") return;

  const dataLayer = window.dataLayer ?? (window.dataLayer = []);
  dataLayer.push({ event: eventName, ...(params ?? {}) });
  window.gtag?.("event", eventName, params ?? {});
}
