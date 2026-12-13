import type { CSSProperties, ReactNode } from "react";
import { site, tel, viberLink, whatsappLink, instagramLink } from "@/content/site";
import { PhoneIcon, ViberIcon, WhatsAppIcon } from "./icons";

/**
 * Accent sets, written out in full so Tailwind sees every class.
 * `fill` is the bright color (ink text on it), `tint` the card background,
 * `deep` the text color on the tint, `ring` the halo around bullet dots.
 */
export const ACCENT = {
  coral: { fill: "bg-coral", tint: "bg-coral-soft", deep: "text-coral-deep", ring: "ring-coral-soft" },
  sun: { fill: "bg-sun", tint: "bg-sun-soft", deep: "text-sun-deep", ring: "ring-sun-soft" },
  mint: { fill: "bg-mint", tint: "bg-mint-soft", deep: "text-mint-deep", ring: "ring-mint-soft" },
  lilac: { fill: "bg-lilac", tint: "bg-lilac-soft", deep: "text-lilac-deep", ring: "ring-lilac-soft" },
  sky: { fill: "bg-sky", tint: "bg-sky-soft", deep: "text-sky-deep", ring: "ring-sky-soft" },
} as const;
export type AccentName = keyof typeof ACCENT;

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1120px] px-6 sm:px-8 ${className}`}>{children}</div>;
}

export function Kicker({ children, className }: { children: ReactNode; className: string }) {
  return (
    <span
      className={`bubble inline-block rounded-full px-3.5 py-1.5 text-[13px] font-black tracking-[.02em] lg:px-4 lg:py-[7px] lg:text-sm ${className}`}
    >
      {children}
    </span>
  );
}

/** Section heading: small speech-bubble label, then the title with one marked phrase. */
export function SectionHead({
  kicker,
  kickerClass,
  before,
  mark,
  after = "",
  markColor,
  lead,
  center = false,
  dark = false,
  id,
}: {
  kicker: string;
  kickerClass: string;
  before: string;
  mark: string;
  after?: string;
  markColor?: string;
  lead?: string;
  center?: boolean;
  dark?: boolean;
  id?: string;
}) {
  return (
    <div className={center ? "lg:text-center" : ""}>
      <Kicker className={kickerClass}>{kicker}</Kicker>
      <h2
        id={id}
        className={`mt-[18px] text-[30px] leading-[1.15] font-black tracking-[-.02em] sm:text-[40px] sm:leading-[1.1] lg:text-5xl lg:leading-[1.08] ${dark ? "text-white" : ""}`}
      >
        {before}
        <span className="marker" style={markColor ? ({ "--marker": markColor } as CSSProperties) : undefined}>
          {mark}
        </span>
        {after}
      </h2>
      {lead && (
        <p
          className={`mt-3.5 text-[17px] leading-[1.6] lg:mt-4 lg:text-[19px] lg:leading-[1.55] ${dark ? "text-white/90" : "text-ink-soft"} ${center ? "lg:mx-auto lg:max-w-[640px]" : ""}`}
        >
          {lead}
        </p>
      )}
    </div>
  );
}

/** Chunky button look shared by every call-to-action. */
export const btn =
  "inline-flex min-h-[54px] items-center justify-center gap-2.5 rounded-2xl border-[3px] border-ink px-4 py-3 text-[17px] font-black shadow-pop transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0.5 active:shadow-none lg:min-h-[52px] lg:text-lg";
/** Variant for buttons on the dark indigo cards. */
export const onDark = "border-white shadow-pop-light";

type LinkProps = { placement: string; className?: string; children: ReactNode; label?: string };

export function CallLink({ placement, className = "", children, label }: LinkProps) {
  return (
    <a href={tel} data-contact="phone" data-placement={placement} aria-label={label} className={className}>
      {children}
    </a>
  );
}

export function ViberLink({ placement, className = "", children }: LinkProps) {
  return (
    <a href={viberLink} data-contact="viber" data-placement={placement} className={className}>
      {children}
    </a>
  );
}

export function WhatsAppLink({ placement, className = "", children, text }: LinkProps & { text: string }) {
  return (
    <a
      href={whatsappLink(text)}
      target="_blank"
      rel="noopener"
      data-contact="whatsapp"
      data-placement={placement}
      className={className}
    >
      {children}
    </a>
  );
}

export function InstagramLink({ placement, className = "", children }: LinkProps) {
  return (
    <a
      href={instagramLink}
      target="_blank"
      rel="noopener"
      data-contact="instagram"
      data-placement={placement}
      className={className}
    >
      {children}
    </a>
  );
}

/** The three main buttons: call (full width), then Viber and WhatsApp side by side. */
export function ContactButtons({
  placement,
  call,
  whatsappText,
  id,
  className = "",
}: {
  placement: string;
  call: string;
  whatsappText: string;
  id?: string;
  className?: string;
}) {
  return (
    <div id={id} className={`grid grid-cols-2 gap-3 ${className}`}>
      <CallLink placement={placement} className={`${btn} col-span-2 bg-coral text-[19px] text-ink lg:text-xl`}>
        <PhoneIcon className="size-5" />
        <span>
          {call} <span className="whitespace-nowrap">{site.phone.display}</span>
        </span>
      </CallLink>
      <ViberLink placement={placement} className={`${btn} bg-viber text-white`}>
        <ViberIcon className="size-5" />
        Viber
      </ViberLink>
      <WhatsAppLink placement={placement} text={whatsappText} className={`${btn} bg-whatsapp text-white`}>
        <WhatsAppIcon className="size-5" />
        WhatsApp
      </WhatsAppLink>
    </div>
  );
}
