import type { ComponentType } from "react";
import type { Copy } from "@/content/copy";
import { BookIcon, BulbIcon, ScreenIcon, SpeechIcon } from "./icons";
import { ServicePanel } from "./ServicePanel";
import { ACCENT, Container, SectionHead, type AccentName } from "./ui";

const PANELS: { accent: AccentName; Icon: ComponentType<{ className?: string }>; tilt: string }[] = [
  { accent: "coral", Icon: SpeechIcon, tilt: "-rotate-4" },
  { accent: "mint", Icon: BulbIcon, tilt: "rotate-4" },
  { accent: "sky", Icon: BookIcon, tilt: "-rotate-3" },
];

export function Services({ c }: { c: Copy }) {
  const s = c.services;
  return (
    <section id="usluge" aria-labelledby="usluge-naslov" className="py-[72px] lg:py-[88px]">
      <Container>
        <SectionHead
          id="usluge-naslov"
          center
          kicker={s.kicker}
          kickerClass="bg-coral-soft text-coral-deep"
          before={s.titleBefore}
          mark={s.titleMark}
          markColor="var(--color-coral-soft)"
          lead={s.lead}
        />

        <div className="mx-auto mt-8 grid max-w-2xl gap-4 lg:mt-12 lg:max-w-none lg:grid-cols-3 lg:gap-5">
          {s.items.map((item, i) => {
            const { accent, Icon, tilt } = PANELS[i];
            const a = ACCENT[accent];
            return (
              <ServicePanel
                key={item.title}
                tint={a.tint}
                defaultOpen={i === 0}
                heading={
                  <>
                    <span
                      className={`grid size-[50px] shrink-0 place-items-center rounded-[15px] border-[3px] border-ink text-ink shadow-pop-sm ${a.fill} ${tilt}`}
                    >
                      <Icon className="size-6" />
                    </span>
                    <span className="text-2xl leading-[1.1] font-black">{item.title}</span>
                  </>
                }
                sub={<p className={`mt-3.5 px-1 text-[15px] leading-[1.45] font-extrabold ${a.deep}`}>{item.sub}</p>}
                list={
                  <ul className="mt-[18px] flex flex-col gap-3.5">
                    {item.list.map((li) => (
                      <li key={li} className="flex items-start gap-3 px-1 text-base leading-[1.45] font-bold lg:text-[17px]">
                        <span aria-hidden className={`mt-2 size-[9px] shrink-0 rounded-full ${a.fill}`} />
                        {li}
                      </li>
                    ))}
                  </ul>
                }
              />
            );
          })}
        </div>

        <p className="mx-auto mt-6 flex max-w-2xl items-start gap-2.5 text-[15px] leading-[1.5] font-extrabold text-ink-soft lg:mt-7 lg:max-w-[640px] lg:items-center lg:justify-center lg:gap-3 lg:text-center lg:text-base">
          <ScreenIcon className="size-[22px] text-sky-deep lg:size-6" />
          {s.note}
        </p>
      </Container>
    </section>
  );
}
