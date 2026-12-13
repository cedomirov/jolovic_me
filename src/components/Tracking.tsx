"use client";

import Script from "next/script";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import {
  CONSENT_KEY,
  anyTracking,
  getConsent,
  rememberAttribution,
  trackContact,
  trackingIds,
  type Consent,
  type ContactMethod,
} from "@/lib/analytics";

type ConsentCopy = { text: string; accept: string; reject: string; more: string; label: string };

/**
 * Loads the Google tag (Consent Mode v2, denied until the visitor agrees) and
 * the Meta Pixel (only after consent), shows the cookie banner, and reports
 * every tap on a phone / Viber / WhatsApp / Instagram link marked data-contact.
 */
export function Tracking({ copy }: { copy: { lat: ConsentCopy; cir: ConsentCopy } }) {
  const pathname = usePathname();
  const script = pathname.startsWith("/cir") ? "cir" : "lat";
  const t = copy[script];
  const [consent, setConsent] = useState<Consent>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reading browser-only storage after mount
    setConsent(getConsent());
    setReady(true);
    rememberAttribution();

    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest<HTMLElement>("[data-contact]");
      if (link) trackContact(link.dataset.contact as ContactMethod, link.dataset.placement ?? "");
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  function choose(value: "granted" | "denied") {
    try {
      localStorage.setItem(CONSENT_KEY, value);
    } catch {
      /* storage blocked: the choice lasts for this page view */
    }
    setConsent(value);
    window.gtag?.("consent", "update", {
      ad_storage: value,
      ad_user_data: value,
      ad_personalization: value,
      analytics_storage: value,
    });
  }

  const googleIds = [trackingIds.ga4, trackingIds.googleAds].filter(Boolean);

  return (
    <>
      {googleIds.length > 0 && (
        <>
          <Script id="gtag-init" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;
var c=null;try{c=localStorage.getItem('${CONSENT_KEY}')}catch(e){}
var g=c==='granted'?'granted':'denied';
gtag('consent','default',{ad_storage:g,ad_user_data:g,ad_personalization:g,analytics_storage:g,wait_for_update:500});
gtag('js',new Date());
${googleIds.map((id) => `gtag('config','${id}');`).join("")}`}
          </Script>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${googleIds[0]}`} strategy="afterInteractive" />
        </>
      )}

      {trackingIds.metaPixel && consent === "granted" && (
        <Script id="meta-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('init','${trackingIds.metaPixel}');fbq('track','PageView');`}
        </Script>
      )}

      {anyTracking && ready && consent === null && (
        <div
          role="dialog"
          aria-label={t.label}
          className="fixed inset-x-3 bottom-3 z-[60] mx-auto max-w-xl rounded-2xl border-[3px] border-ink bg-white p-4 text-ink shadow-soft sm:bottom-5"
        >
          <p className="text-sm leading-snug font-semibold">
            {t.text}{" "}
            <a href={script === "cir" ? "/cir/politika-privatnosti" : "/politika-privatnosti"} className="font-extrabold underline">
              {t.more}
            </a>
          </p>
          <div className="mt-3 flex gap-2">
            <button
              type="button"
              onClick={() => choose("granted")}
              className="flex-1 cursor-pointer rounded-xl border-2 border-ink bg-ink py-2.5 text-sm font-black text-white"
            >
              {t.accept}
            </button>
            <button
              type="button"
              onClick={() => choose("denied")}
              className="flex-1 cursor-pointer rounded-xl border-2 border-ink/20 py-2.5 text-sm font-black"
            >
              {t.reject}
            </button>
          </div>
        </div>
      )}
    </>
  );
}

/** Footer link that forgets the cookie choice, so the banner asks again. */
export function CookieSettingsLink({ label, className }: { label: string; className?: string }) {
  if (!anyTracking) return null;
  return (
    <button
      type="button"
      className={`cursor-pointer underline ${className ?? ""}`}
      onClick={() => {
        try {
          localStorage.removeItem(CONSENT_KEY);
        } catch {
          /* nothing stored */
        }
        location.reload();
      }}
    >
      {label}
    </button>
  );
}
