import Image from "next/image";
import type { Copy } from "@/content/copy";
import heroImage from "@/assets/images/hero-ilustracija.png";
import { CheckIcon } from "./icons";
import { ContactButtons, Container, Kicker } from "./ui";

const tile =
  "absolute grid size-[50px] place-items-center rounded-[14px] border-[3px] border-ink text-2xl font-black text-ink shadow-pop-sm lg:size-16 lg:rounded-2xl lg:text-[30px] lg:shadow-pop";

export function Hero({ c }: { c: Copy }) {
  const h = c.hero;
  return (
    <section className="relative overflow-hidden">
      <div aria-hidden className="absolute -top-[90px] -left-20 size-60 rounded-full bg-sun-soft lg:-top-[110px] lg:-left-[90px] lg:size-[300px]" />
      <div aria-hidden className="absolute top-[140px] -right-[150px] hidden size-[380px] rounded-full bg-mint-soft lg:block" />

      <Container className="relative grid items-center gap-12 pt-8 pb-16 lg:grid-cols-[1.1fr_.9fr] lg:gap-14 lg:pt-16 lg:pb-[100px]">
        <div>
          <h1>
            <Kicker className="bg-coral text-ink">
              {h.kicker.start}
              <span className="hidden sm:inline">{h.kicker.wide}</span>
              {h.kicker.end}
            </Kicker>{" "}
            <span className="mt-5 block text-[38px] leading-[1.08] font-black tracking-[-.025em] sm:text-[52px] lg:mt-[26px] lg:text-[66px] lg:leading-[1.03]">
              {h.titleBefore}
              <span className="marker">{h.titleMark}</span>
            </span>
          </h1>
          <p className="mt-[18px] font-hand text-[28px] leading-none font-bold text-coral-deep lg:mt-5 lg:text-[32px]">
            {h.slogan}
          </p>
          <p className="mt-3.5 max-w-[560px] text-lg leading-[1.6] text-ink-soft lg:text-xl lg:leading-[1.55]">{h.lead}</p>

          <ContactButtons
            id="hero-cta"
            placement="hero"
            call={h.call}
            whatsappText={h.whatsappText}
            className="mt-7 max-w-[520px] lg:mt-8"
          />

          <p className="mt-5 flex items-start gap-2.5 text-[15px] leading-[1.45] font-extrabold lg:items-center lg:text-base">
            <span className="mt-px grid size-[22px] shrink-0 place-items-center rounded-full bg-mint text-ink lg:mt-0">
              <CheckIcon className="size-[13px]" />
            </span>
            {h.note}
          </p>

          <ul className="mt-[22px] hidden flex-wrap gap-2 text-sm font-extrabold sm:flex">
            {h.chips.map((chip, i) => (
              <li key={chip} className="inline-flex items-center gap-2 rounded-full border-2 border-ink/10 bg-white px-3.5 py-1.5">
                <span aria-hidden className={`size-2.5 rounded-full ${["bg-coral", "bg-mint", "bg-lilac"][i]}`} />
                {chip}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto w-[300px] sm:w-[360px] lg:w-[420px]">
          <div aria-hidden className="absolute inset-0 translate-x-3 translate-y-2.5 rotate-6 rounded-[34px] bg-mint lg:translate-x-4 lg:translate-y-3 lg:rounded-[44px]" />
          <div aria-hidden className="absolute inset-0 -translate-x-2.5 -rotate-3 rounded-[34px] bg-sun lg:-translate-x-3 lg:rounded-[44px]" />
          <Image
            src={heroImage}
            alt={h.imageAlt}
            preload
            placeholder="blur"
            sizes="(min-width: 1024px) 420px, (min-width: 640px) 360px, 300px"
            className="relative block aspect-[4/5] w-full rounded-[34px] border-4 border-ink object-cover shadow-pop lg:rounded-[44px]"
          />
          <span aria-hidden className={`${tile} top-[10%] -left-5 -rotate-12 bg-coral lg:-left-[26px]`}>
            {h.tiles[0]}
          </span>
          <span aria-hidden className={`${tile} top-[34%] -right-[22px] rotate-[10deg] bg-lilac lg:-right-7`}>
            {h.tiles[1]}
          </span>
          <span aria-hidden className={`${tile} bottom-[14%] -left-3.5 -rotate-6 bg-sun lg:-left-[18px]`}>
            {h.tiles[2]}
          </span>
          <p className="absolute -right-4 -bottom-[22px] grid size-[104px] rotate-12 place-items-center rounded-full border-[3px] border-ink bg-coral text-center text-xs leading-[1.2] font-black text-ink uppercase shadow-pop lg:-right-[26px] lg:-bottom-[30px] lg:size-[132px] lg:text-sm">
            <span>
              {h.sticker[0]}
              <br />
              {h.sticker[1]}
              <br />
              <span className="mt-0.5 inline-block text-[1.3em]">{h.sticker[2]}</span>
            </span>
          </p>
        </div>
      </Container>
    </section>
  );
}
