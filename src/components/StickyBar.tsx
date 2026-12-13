"use client";

import { useEffect, useState } from "react";
import { tel, viberLink, whatsappLink } from "@/content/site";
import { PhoneIcon } from "./icons";

/**
 * Phone-only call / Viber / WhatsApp bar. It slides in once the hero buttons
 * scroll out of view, so a contact button is always one tap away.
 */
export function StickyBar({
  labels,
  whatsappText,
}: {
  labels: { label: string; call: string; viber: string; whatsapp: string };
  whatsappText: string;
}) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const target = document.getElementById("hero-cta");
    if (!target) return;
    const io = new IntersectionObserver(([entry]) => {
      setShow(!entry.isIntersecting && entry.boundingClientRect.top < 0);
    });
    io.observe(target);
    return () => io.disconnect();
  }, []);

  const item =
    "flex min-h-12 items-center justify-center gap-1.5 rounded-xl border-2 border-ink px-1 text-[15px] font-black";
  const tab = show ? 0 : -1;

  return (
    <nav
      aria-label={labels.label}
      aria-hidden={!show}
      className={`fixed inset-x-0 bottom-0 z-50 border-t-2 border-ink/10 bg-white/95 px-3.5 pt-2.5 pb-[max(14px,env(safe-area-inset-bottom))] shadow-[0_-10px_30px_-12px_rgb(42_35_86/0.35)] backdrop-blur transition-transform duration-300 lg:hidden ${
        show ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <div className="mx-auto grid max-w-md grid-cols-[1.3fr_1fr_1fr] gap-2">
        <a href={tel} data-contact="phone" data-placement="sticky" tabIndex={tab} className={`${item} bg-coral text-ink`}>
          <PhoneIcon className="size-4" />
          {labels.call}
        </a>
        <a href={viberLink} data-contact="viber" data-placement="sticky" tabIndex={tab} className={`${item} bg-viber text-white`}>
          {labels.viber}
        </a>
        <a
          href={whatsappLink(whatsappText)}
          target="_blank"
          rel="noopener"
          data-contact="whatsapp"
          data-placement="sticky"
          tabIndex={tab}
          className={`${item} bg-whatsapp text-white`}
        >
          {labels.whatsapp}
        </a>
      </div>
    </nav>
  );
}
