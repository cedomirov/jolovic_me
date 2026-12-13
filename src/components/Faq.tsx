import type { Copy } from "@/content/copy";
import { Container, SectionHead } from "./ui";

const PLUS = ["bg-coral", "bg-mint", "bg-sun", "bg-lilac", "bg-sky"];

export function Faq({ c }: { c: Copy }) {
  const s = c.faq;
  return (
    <section id="pitanja" aria-labelledby="pitanja-naslov" className="bg-paper py-[72px] lg:py-24">
      <Container className="grid lg:grid-cols-[.8fr_1.2fr] lg:gap-14">
        <div className="mx-auto w-full max-w-2xl lg:max-w-none">
          <SectionHead
            id="pitanja-naslov"
            kicker={s.kicker}
            kickerClass="bg-sun-soft text-sun-deep"
            before={s.titleBefore}
            mark={s.titleMark}
            after={s.titleAfter}
          />
        </div>
        <div className="mx-auto mt-7 flex w-full max-w-2xl flex-col gap-3 lg:mt-0 lg:max-w-none">
          {s.items.map((item, i) => (
            <details
              key={item.q}
              open={i === 0}
              className="group rounded-2xl border-2 border-line bg-cream open:bg-white open:shadow-soft lg:rounded-[18px]"
            >
              <summary className="flex cursor-pointer items-center justify-between gap-3.5 px-[18px] py-4 text-base leading-[1.35] font-black lg:gap-4 lg:px-[22px] lg:py-[18px] lg:text-[19px]">
                {item.q}
                <span
                  aria-hidden
                  className={`faq-plus grid size-[30px] shrink-0 place-items-center rounded-full text-xl leading-none text-ink transition-[rotate] lg:size-8 lg:text-[22px] ${PLUS[i % PLUS.length]}`}
                >
                  +
                </span>
              </summary>
              <p className="-mt-1.5 px-[18px] pb-[18px] text-base leading-[1.6] text-ink-soft lg:-mt-2 lg:px-[22px] lg:pb-5 lg:text-[17px]">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
