import Image from "next/image";
import type { ComponentType } from "react";
import type { Copy } from "@/content/copy";
import aboutImage from "@/assets/images/o-centru-ilustracija.png";
import { FamilyIcon, StarIcon, TargetIcon } from "./icons";
import { ACCENT, Container, SectionHead, type AccentName } from "./ui";

const PRINCIPLES: { accent: AccentName; Icon: ComponentType<{ className?: string }> }[] = [
  { accent: "mint", Icon: TargetIcon },
  { accent: "sun", Icon: StarIcon },
  { accent: "lilac", Icon: FamilyIcon },
];

export function About({ c }: { c: Copy }) {
  const s = c.about;
  return (
    <section id="o-centru" aria-labelledby="o-centru-naslov" className="py-[72px] lg:py-24">
      <Container className="grid lg:grid-cols-[.95fr_1.05fr] lg:gap-x-16">
        <div className="mx-auto w-full max-w-2xl lg:col-start-2 lg:row-start-1 lg:max-w-none lg:self-end">
          <SectionHead
            id="o-centru-naslov"
            kicker={s.kicker}
            kickerClass="bg-sky-soft text-sky-deep"
            before={s.titleBefore}
            mark={s.titleMark}
            markColor="var(--color-sky-soft)"
          />
        </div>

        <div className="relative mx-auto mt-8 w-[calc(100%-16px)] max-w-2xl lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:mt-0 lg:w-full lg:self-center">
          <div aria-hidden className="absolute inset-0 translate-x-2.5 translate-y-2.5 rotate-3 rounded-[28px] bg-lilac lg:translate-x-3.5 lg:translate-y-3.5 lg:rounded-[36px]" />
          <Image
            src={aboutImage}
            alt={s.imageAlt}
            placeholder="blur"
            sizes="(min-width: 1120px) 490px, (min-width: 1024px) 45vw, (min-width: 672px) 640px, 100vw"
            className="relative block aspect-[4/3] w-full rounded-[28px] border-4 border-ink object-cover shadow-pop lg:rounded-[36px]"
          />
          <span
            aria-hidden
            className="absolute -top-[22px] -left-5 hidden size-16 -rotate-10 place-items-center rounded-2xl border-[3px] border-ink bg-coral text-[30px] font-black text-ink shadow-pop lg:grid"
          >
            {s.tile}
          </span>
        </div>

        <div className="mx-auto w-full max-w-2xl lg:col-start-2 lg:row-start-2 lg:max-w-none lg:self-start">
          <p className="mt-8 text-[17px] leading-[1.6] text-ink-soft lg:mt-[22px] lg:text-[19px] lg:leading-[1.65]">{s.lead}</p>

          <ul className="mt-7 flex flex-col gap-5">
            {s.principles.map((p, i) => {
              const { accent, Icon } = PRINCIPLES[i];
              const a = ACCENT[accent];
              return (
                <li key={p.title} className="flex gap-3.5">
                  <span className={`grid size-11 shrink-0 place-items-center rounded-[14px] lg:size-12 ${a.tint} ${a.deep}`}>
                    <Icon className="size-[22px] lg:size-6" />
                  </span>
                  <div>
                    <h3 className="pt-0.5 text-[17px] leading-[1.3] font-black lg:text-[19px]">{p.title}</h3>
                    <p className="mt-[3px] text-[15px] leading-[1.55] text-ink-soft lg:text-base">{p.text}</p>
                  </div>
                </li>
              );
            })}
          </ul>

          <div className="mt-7 rounded-[20px] border-2 border-ink/10 bg-white p-5 lg:rounded-[22px] lg:px-6 lg:py-[22px]">
            <p className="text-xs font-black tracking-[.06em] text-coral-deep uppercase lg:text-[13px]">{s.founderLabel}</p>
            <p className="mt-1.5 text-[19px] leading-[1.3] font-black lg:text-[22px] lg:leading-[1.25]">{s.founderName}</p>
            <p className="mt-2 text-[15px] leading-[1.6] text-ink-soft lg:text-base">{s.founderText}</p>
          </div>
        </div>
      </Container>
    </section>
  );
}
