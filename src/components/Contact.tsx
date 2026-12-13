import type { Copy, Script } from "@/content/copy";
import { paths } from "@/content/copy";
import { instagramLink, mailLink, mapsLink, site } from "@/content/site";
import { ContactForm } from "./ContactForm";
import { InstagramIcon, PhoneIcon, PinIcon, ViberIcon, WhatsAppIcon } from "./icons";
import { CallLink, Container, InstagramLink, SectionHead, ViberLink, WhatsAppLink, btn, onDark } from "./ui";

const label = "text-xs font-black tracking-[.06em] text-sun uppercase";
const card = "rounded-2xl bg-white/[.08] p-4 lg:rounded-[18px]";
const smallBtn = `${btn} ${onDark} min-h-12 gap-1.5 px-1.5 py-2.5 text-sm text-white lg:min-h-[52px] lg:gap-2 lg:px-3 lg:text-base`;

export function Contact({ c, script }: { c: Copy; script: Script }) {
  const s = c.contact;
  return (
    <section
      id="kontakt"
      aria-labelledby="kontakt-naslov"
      className="dots dots-faint relative overflow-hidden bg-ink pt-[72px] pb-14 text-white lg:py-24"
    >
      <div aria-hidden className="absolute -top-20 -right-20 size-[220px] rounded-full bg-coral opacity-35 lg:-top-[120px] lg:right-auto lg:-left-[100px] lg:size-80" />
      <div aria-hidden className="absolute right-[30%] -bottom-[140px] hidden size-[300px] rounded-full bg-lilac opacity-35 lg:block" />

      <Container className="relative grid items-start gap-10 lg:grid-cols-2 lg:gap-14">
        <div className="mx-auto w-full max-w-2xl lg:max-w-none">
          <SectionHead
            id="kontakt-naslov"
            dark
            kicker={s.kicker}
            kickerClass="bg-sun text-ink"
            before={s.titleBefore}
            mark={s.titleMark}
            after={s.titleAfter}
            markColor="var(--color-coral)"
            lead={s.lead}
          />

          <CallLink
            placement="contact"
            className={`${btn} ${onDark} mt-7 flex w-full bg-coral px-6 py-[15px] text-2xl text-ink lg:justify-between lg:py-[18px] lg:text-[28px]`}
          >
            <span className="flex items-center gap-3">
              <PhoneIcon className="size-6" />
              {site.phone.display}
            </span>
            <span className="hidden text-base lg:inline">{s.call}</span>
          </CallLink>

          <div className="mt-3 grid grid-cols-3 gap-2.5 lg:gap-3">
            <ViberLink placement="contact" className={`${smallBtn} bg-viber`}>
              <ViberIcon className="hidden size-[18px] sm:block" />
              {s.viber}
            </ViberLink>
            <WhatsAppLink placement="contact" text={c.hero.whatsappText} className={`${smallBtn} bg-whatsapp`}>
              <WhatsAppIcon className="hidden size-[18px] sm:block" />
              {s.whatsapp}
            </WhatsAppLink>
            <InstagramLink placement="contact" className={`${smallBtn} bg-instagram`}>
              <InstagramIcon className="hidden size-[18px] sm:block" />
              {s.instagram}
            </InstagramLink>
          </div>

          <div className="mt-7 grid grid-cols-2 gap-3 text-sm leading-[1.55] font-bold sm:grid-cols-3 lg:text-[15px]">
            <div className={card}>
              <p className={label}>{s.hoursLabel}</p>
              <p className="mt-1 lg:mt-2">
                <span className="lg:hidden">{s.hoursDays}</span>
                <span className="hidden lg:inline">{s.hoursDaysShort}</span>
                <br />
                {s.hoursTime}
              </p>
            </div>
            <a href={mapsLink} target="_blank" rel="noopener" data-contact="maps" data-placement="contact" className={`${card} group block`}>
              <p className={label}>{s.addressLabel}</p>
              <p className="mt-1 lg:mt-2">
                {c.place.street}
                <br />
                {c.place.area}
              </p>
              <p className="mt-1 text-[13px] font-extrabold text-white/70 underline group-hover:text-white lg:hidden">{s.mapShort}</p>
            </a>
            <div className={`${card} col-span-2 sm:col-span-1`}>
              <p className={label}>{s.writeLabel}</p>
              <p className="mt-1 lg:mt-2">
                <a href={mailLink} data-contact="email" data-placement="contact" className="underline hover:text-sun">
                  {site.email}
                </a>
                <br />
                <a href={instagramLink} target="_blank" rel="noopener" data-contact="instagram" data-placement="contact-text" className="underline hover:text-sun">
                  @{site.instagram}
                </a>
              </p>
            </div>
          </div>

          <a
            href={mapsLink}
            target="_blank"
            rel="noopener"
            data-contact="maps"
            data-placement="contact-map"
            className="group relative mt-3 hidden h-[170px] place-items-center overflow-hidden rounded-[20px] border-[3px] border-white/[.12] bg-[#3a3370] text-[15px] font-extrabold text-white/80 hover:text-white lg:grid"
          >
            <svg aria-hidden viewBox="0 0 520 170" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full">
              <g fill="none" stroke="rgb(255 255 255 / .1)" strokeWidth="14" strokeLinecap="round">
                <path d="M-20 120C80 100 140 40 260 60s220 70 300 30" />
                <path d="M120 -20c10 60 30 120 10 210" />
                <path d="M380 -20c-30 70-10 130 40 210" />
              </g>
              <path d="M-20 150c120-20 260 10 560-40" fill="none" stroke="rgb(255 255 255 / .06)" strokeWidth="26" />
            </svg>
            <span className="relative flex flex-col items-center gap-2">
              <span className="grid size-11 place-items-center rounded-full border-[3px] border-ink bg-coral text-ink shadow-pop transition-transform group-hover:-translate-y-0.5">
                <PinIcon className="size-[22px]" />
              </span>
              {s.map}
            </span>
          </a>
        </div>

        <div className="mx-auto w-full max-w-2xl rounded-[26px] border-[3px] border-ink bg-white px-5 py-6 text-ink shadow-[0_5px_0_var(--color-sun)] lg:max-w-none lg:rounded-[32px] lg:p-8 lg:shadow-[0_6px_0_var(--color-sun)]">
          <ContactForm f={c.form} script={script} privacyHref={paths.privacy[script]} />
        </div>
      </Container>
    </section>
  );
}
