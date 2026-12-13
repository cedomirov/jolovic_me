import type { ComponentType } from "react";
import type { Copy } from "@/content/copy";
import { site } from "@/content/site";
import { BookIcon, LettersIcon, SpeechIcon } from "./icons";
import { ACCENT, CallLink, Container, SectionHead, ViberLink, btn, onDark, type AccentName } from "./ui";

const GROUPS: { accent: AccentName; Icon: ComponentType<{ className?: string }>; tilt: string }[] = [
  { accent: "coral", Icon: SpeechIcon, tilt: "-rotate-4" },
  { accent: "sun", Icon: LettersIcon, tilt: "rotate-3" },
  { accent: "lilac", Icon: BookIcon, tilt: "-rotate-3" },
];

export function Concerns({ c }: { c: Copy }) {
  const s = c.concerns;
  return (
    <section aria-labelledby="brine-naslov" className="bg-paper py-[72px] lg:py-[88px]">
      <Container>
        <SectionHead
          id="brine-naslov"
          center
          kicker={s.kicker}
          kickerClass="bg-mint-soft text-mint-deep"
          before={s.titleBefore}
          mark={s.titleMark}
          after={s.titleAfter}
          markColor="var(--color-mint-soft)"
          lead={s.lead}
        />

        <div className="mx-auto mt-8 grid max-w-2xl gap-4 lg:mt-12 lg:max-w-none lg:grid-cols-3 lg:gap-5">
          {s.groups.map((g, i) => {
            const { accent, Icon, tilt } = GROUPS[i];
            const a = ACCENT[accent];
            return (
              <div key={g.title} className={`rounded-[28px] px-[18px] pt-[22px] pb-6 lg:px-5 lg:pt-[26px] lg:pb-5 ${a.tint}`}>
                <h3 className="flex items-center gap-3.5 px-1">
                  <span
                    className={`grid size-[50px] shrink-0 place-items-center rounded-[15px] border-[3px] border-ink text-ink shadow-pop-sm ${a.fill} ${tilt}`}
                  >
                    <Icon className="size-6" />
                  </span>
                  <span>
                    <span className="block text-[22px] leading-[1.1] font-black lg:text-2xl">{g.title}</span>
                    <span className={`mt-1 block text-sm font-extrabold ${a.deep}`}>{g.sub}</span>
                  </span>
                </h3>
                <ul className="mt-[18px] flex flex-col gap-3.5 lg:gap-2.5">
                  {g.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 px-1 text-base leading-[1.45] font-bold lg:rounded-2xl lg:bg-white lg:px-4 lg:py-3.5 lg:text-[17px] lg:leading-[1.4]"
                    >
                      <span aria-hidden className={`mt-[7px] size-2.5 shrink-0 rounded-full ring-4 ${a.fill} ${a.ring}`} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <div className="dots dots-faint relative mx-auto mt-8 max-w-2xl overflow-hidden rounded-[28px] bg-ink px-6 py-8 text-white lg:mt-10 lg:grid lg:max-w-none lg:grid-cols-[1fr_auto] lg:items-center lg:gap-10 lg:rounded-[32px] lg:px-11 lg:py-10">
          <div aria-hidden className="absolute -top-20 -right-[70px] size-[170px] rounded-full bg-coral opacity-55 lg:-top-[70px] lg:right-[180px] lg:size-[200px]" />
          <div className="relative">
            <h3 className="text-2xl leading-[1.2] font-black lg:text-[30px] lg:leading-[1.15]">{s.help.title}</h3>
            <p className="mt-3 max-w-[640px] text-[17px] leading-[1.6] text-white/90 lg:text-[19px] lg:leading-[1.55]">
              {s.help.text}
            </p>
          </div>
          <div className="relative mt-6 flex flex-col gap-3 lg:mt-0">
            <CallLink placement="concerns" className={`${btn} ${onDark} bg-coral text-ink`}>
              {s.help.call} {site.phone.display}
            </CallLink>
            <ViberLink placement="concerns" className={`${btn} ${onDark} bg-viber text-white`}>
              {s.help.viber}
            </ViberLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
