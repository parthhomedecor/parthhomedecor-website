const WHATSAPP_SOURCE_KEY = "parth_whatsapp_source";
const WHATSAPP_PHONE = "917017237170";

function paidCampaign(value: string) {
  return /(?:^|[^a-z])(paid|ad|ads|cpc|ppc|sponsored)(?:$|[^a-z])/i.test(value);
}

function cleanSource(value: string) {
  return value
    .replace(/[^a-z0-9 -]/gi, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 32)
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function inferWhatsAppSource() {
  const params = new URLSearchParams(window.location.search);
  const utmSource = params.get("utm_source")?.trim() ?? "";
  const utmMedium = params.get("utm_medium")?.trim() ?? "";
  const utmCampaign = params.get("utm_campaign")?.trim() ?? "";
  const campaignContext = `${utmSource} ${utmMedium} ${utmCampaign}`;
  const isPaid = paidCampaign(campaignContext);
  const normalizedSource = utmSource.toLowerCase();

  if (/\bmaps?\b/i.test(campaignContext)) return "Google Maps";
  if (normalizedSource) {
    if (/\b(instagram|ig)\b/i.test(normalizedSource)) {
      return isPaid ? "Instagram Ad" : "Instagram";
    }
    if (/\b(facebook|fb)\b/i.test(normalizedSource)) {
      return isPaid ? "Facebook Ad" : "Facebook";
    }
    if (/\bgoogle\b/i.test(normalizedSource)) {
      return isPaid ? "Google Ad" : "Google Search";
    }
    const source = cleanSource(utmSource);
    return source ? `${source}${isPaid ? " Ad" : ""}` : "Campaign";
  }
  if (utmMedium || utmCampaign) {
    const campaign = cleanSource(utmCampaign || utmMedium);
    return `${campaign || "Campaign"}${isPaid ? " Ad" : ""}`;
  }

  if (!document.referrer) return "Direct";
  const referrer = new URL(document.referrer);
  const host = referrer.hostname.toLowerCase();
  if (
    host.startsWith("maps.google.") ||
    (host.includes("google.") && /\/maps(?:\/|$)/i.test(referrer.pathname))
  ) {
    return "Google Maps";
  }
  if (/instagram\.com$|instagram\.com\./i.test(host)) return "Instagram";
  if (/facebook\.com$|fb\.com$|facebook\.com\./i.test(host)) return "Facebook";
  if (host.includes("google.")) return "Google Search";
  return "Referral";
}

export function captureWhatsAppSource() {
  const existing = window.sessionStorage.getItem(WHATSAPP_SOURCE_KEY);
  if (existing) return existing;

  const source = inferWhatsAppSource();
  window.sessionStorage.setItem(WHATSAPP_SOURCE_KEY, source);
  return source;
}

export function appendWhatsAppSource(message: string) {
  const source =
    window.sessionStorage.getItem(WHATSAPP_SOURCE_KEY) ?? inferWhatsAppSource();
  if (source === "Direct") return message;

  const sourceLine = `[Source: ${source}]`;
  if (message.includes(sourceLine)) return message;
  const cleanMessage = message.trimEnd();
  return cleanMessage ? `${cleanMessage}\n${sourceLine}` : sourceLine;
}

export function buildWhatsAppUrl(message: string) {
  const url = new URL(`https://wa.me/${WHATSAPP_PHONE}`);
  url.searchParams.set("text", appendWhatsAppSource(message));
  return url.toString();
}
