/**
 * Browser-side conversion tracking for Meta (Pixel) and Google (GA4 + Ads).
 * Every call is a no-op until the matching script is loaded, which happens
 * only when its ID is configured (and, for Meta, after cookie consent).
 *
 * No health details (the message text, the child's age) are ever sent to
 * ad platforms: only that a contact happened and through which channel.
 */

type Fn = (...args: unknown[]) => void;
declare global {
  interface Window {
    fbq?: Fn;
    gtag?: Fn;
    dataLayer?: unknown[];
  }
}

export const trackingIds = {
  metaPixel: process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "",
  ga4: process.env.NEXT_PUBLIC_GA4_ID ?? "",
  googleAds: process.env.NEXT_PUBLIC_GOOGLE_ADS_ID ?? "",
  googleAdsLeadLabel: process.env.NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL ?? "",
  googleAdsContactLabel: process.env.NEXT_PUBLIC_GOOGLE_ADS_CONTACT_LABEL ?? "",
};

export const anyTracking = Boolean(trackingIds.metaPixel || trackingIds.ga4 || trackingIds.googleAds);

export type ContactMethod = "phone" | "viber" | "whatsapp" | "instagram" | "email" | "maps";

/**
 * A tap on a phone / Viber / WhatsApp / email link: a contact, reported to
 * GA4 and as an ad conversion. Map and Instagram taps aren't contacts, so
 * they get their own GA4 event and never count as a conversion.
 */
export function trackContact(method: ContactMethod, placement: string) {
  if (method === "maps") {
    window.gtag?.("event", "directions_click", { placement });
    return;
  }
  if (method === "instagram") {
    window.gtag?.("event", "instagram_click", { placement });
    return;
  }
  window.fbq?.("track", "Contact", { content_name: method });
  window.gtag?.("event", "contact_click", { method, placement });
  const { googleAds, googleAdsContactLabel } = trackingIds;
  if (googleAds && googleAdsContactLabel) {
    window.gtag?.("event", "conversion", { send_to: `${googleAds}/${googleAdsContactLabel}` });
  }
}

/** A successfully sent contact form. `eventId` deduplicates with the server-side Meta event. */
export function trackLead(eventId: string) {
  window.fbq?.("track", "Lead", {}, { eventID: eventId });
  window.gtag?.("event", "generate_lead", { method: "form" });
  const { googleAds, googleAdsLeadLabel } = trackingIds;
  if (googleAds && googleAdsLeadLabel) {
    window.gtag?.("event", "conversion", { send_to: `${googleAds}/${googleAdsLeadLabel}`, transaction_id: eventId });
  }
}

export const CONSENT_KEY = "tj-consent";
export type Consent = "granted" | "denied" | null;

/** The visitor's cookie choice, or null if they have not chosen yet. */
export function getConsent(): Consent {
  try {
    const v = localStorage.getItem(CONSENT_KEY);
    return v === "granted" || v === "denied" ? v : null;
  } catch {
    return null;
  }
}

const ATTR_KEY = "tj-attribution";
const ATTR_PARAMS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gclid", "fbclid"];

/** Remember where the visitor came from (first landing in this tab), so form messages show the source. */
export function rememberAttribution() {
  try {
    if (sessionStorage.getItem(ATTR_KEY)) return;
    const params = new URLSearchParams(location.search);
    const attr: Record<string, string> = {};
    for (const k of ATTR_PARAMS) {
      const v = params.get(k);
      if (v) attr[k] = v.slice(0, 200);
    }
    if (document.referrer && !document.referrer.startsWith(location.origin)) {
      attr.referrer = document.referrer.slice(0, 200);
    }
    attr.landing = location.pathname;
    sessionStorage.setItem(ATTR_KEY, JSON.stringify(attr));
  } catch {
    /* storage blocked: attribution is optional */
  }
}

export function getAttribution(): Record<string, string> {
  try {
    return JSON.parse(sessionStorage.getItem(ATTR_KEY) ?? "{}");
  } catch {
    return {};
  }
}
