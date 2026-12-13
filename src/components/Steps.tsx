import type { Copy } from "@/content/copy";
import { site } from "@/content/site";
import { CheckIcon } from "./icons";
import { CallLink, Container, SectionHead, btn, onDark } from "./ui";

const NUMBER_FILL = ["bg-coral", "bg-mint", "bg-lilac"];

function Step({ n, title, text }: { n: number; title: string; text: string }) {
  return (
    <div className="flex gap-3.5 lg:gap-4">
      <span
        aria-hidden
        className={`grid size-10 shrink-0 place-items-center rounded-full border-[3px] border-ink text-[17px] font-black text-ink lg:size-11 lg:text-[19px] ${NUMBER_FILL[n - 1]}`}
      >
        {n}
      </span>
      <div>
        <h3 className="pt-2 text-lg leading-[1.25] font-black lg:pt-[9px] lg:text-xl">{title}</h3>
        <p className="mt-1 text-[15px] leading-[1.55] text-ink-soft lg:text-base">{text}</p>
      </div>
    </div>
  );
}

export function Steps({ c }: { c: Copy }) {
  const s = c.steps;
  const [first, ...rest] = s.items;
  return (
    <section id="konsultacija" aria-labelledby="koraci-naslov" className="dots bg-sun py-[72px] lg:py-[88px]">
      <Container>
        <SectionHead
          id="koraci-naslov"
          center
          kicker={s.kicker}
          kickerClass="bg-ink text-white"
          before={s.titleBefore}
          mark={s.titleMark}
          markColor="#fff"
        />

        <div className="mx-auto mt-7 grid max-w-2xl items-center gap-9 lg:mt-12 lg:max-w-none lg:grid-cols-[1.05fr_.95fr] lg:gap-8">
          <ol className="rounded-[28px] border-[3px] border-ink bg-white p-4 shadow-pop lg:p-6">
            <li className="rounded-[20px] bg-coral-soft px-4 pt-4 pb-5 lg:px-[22px] lg:pt-5 lg:pb-6">
              <span className="inline-block rounded-full border-2 border-ink bg-coral px-3 py-[5px] text-[13px] font-black tracking-[.03em] text-ink uppercase">
                {s.freeLabel}
              </span>
              <div className="mt-4">
                <Step n={1} title={first.title} text={first.text} />
              </div>
            </li>
            {rest.map((step, i) => (
              <li key={step.title} className={`px-1 lg:px-[22px] ${i === 0 ? "pt-[22px] lg:pt-[26px]" : "pt-5 lg:pt-[22px]"} ${i === rest.length - 1 ? "pb-1.5 lg:pb-2" : ""}`}>
                <Step n={i + 2} title={step.title} text={step.text} />
              </li>
            ))}
          </ol>

          <div className="relative rounded-[26px] border-[3px] border-ink bg-ink px-[22px] pt-[30px] pb-6 text-white lg:rounded-[32px] lg:p-9 lg:shadow-[0_6px_0_rgb(42_35_86/0.35)]">
            <span className="absolute -top-4 -right-1 rotate-6 rounded-full border-[3px] border-ink bg-coral px-3.5 py-1.5 text-[13px] font-black text-ink uppercase shadow-pop-sm lg:-top-[22px] lg:-right-[18px] lg:px-[18px] lg:py-2 lg:text-base lg:shadow-pop">
              {s.card.badge}
            </span>
            <h3 className="text-[23px] leading-[1.2] font-black lg:text-[28px] lg:leading-[1.15]">{s.card.title}</h3>
            <ul className="mt-5 flex flex-col gap-3.5 text-base leading-[1.45] font-bold lg:mt-[22px] lg:text-lg">
              {s.card.checks.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-sun text-ink lg:size-[26px]">
                    <CheckIcon className="size-3.5" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-[22px] inline-block rounded-full bg-white/[.12] px-3 py-[7px] text-[13px] font-extrabold lg:mt-6 lg:px-3.5 lg:text-sm">
              {s.card.chip}
            </p>
            <CallLink placement="consultation" className={`${btn} ${onDark} mt-6 flex w-full bg-coral text-ink lg:mt-[26px]`}>
              {s.card.cta} {site.phone.display}
            </CallLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
