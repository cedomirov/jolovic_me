import { getCopy, otherScript, paths, type Script } from "@/content/copy";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { Container } from "./ui";

export function PrivacyPage({ script }: { script: Script }) {
  const c = getCopy(script);
  const p = c.privacy;
  const switchHref = paths.privacy[otherScript(script)];
  return (
    <div lang={script === "cir" ? "sr-Cyrl" : "sr-Latn"}>
      <Header c={c} script={script} switchHref={switchHref} onHome={false} />
      <main className="py-14 lg:py-20">
        <Container className="max-w-[760px]">
          <a href={paths.home[script]} className="text-[15px] font-extrabold text-coral-deep hover:underline">
            {p.back}
          </a>
          <h1 className="mt-5 text-[34px] leading-[1.1] font-black tracking-[-.02em] lg:text-5xl">{p.title}</h1>
          <p className="mt-3 text-[15px] font-bold text-ink-soft">{p.updated}</p>
          <div className="mt-10 flex flex-col gap-8">
            {p.sections.map((s) => (
              <section key={s.h}>
                <h2 className="text-[22px] leading-[1.25] font-black lg:text-2xl">{s.h}</h2>
                <p className="mt-2.5 text-[17px] leading-[1.65] text-ink-soft">{s.p}</p>
              </section>
            ))}
          </div>
        </Container>
      </main>
      <Footer c={c} script={script} switchHref={switchHref} stickyBar={false} />
    </div>
  );
}
