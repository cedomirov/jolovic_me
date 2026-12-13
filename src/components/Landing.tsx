import { getCopy, type Script } from "@/content/copy";
import { pageJsonLd } from "@/lib/seo";
import { About } from "./About";
import { Concerns } from "./Concerns";
import { Contact } from "./Contact";
import { Faq } from "./Faq";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { Hero } from "./Hero";
import { JsonLd } from "./JsonLd";
import { Services } from "./Services";
import { StickyBar } from "./StickyBar";
import { Steps } from "./Steps";

/** The whole one-page site, in Latin or Cyrillic. */
export function Landing({ script }: { script: Script }) {
  const c = getCopy(script);
  return (
    <div lang={script === "cir" ? "sr-Cyrl" : "sr-Latn"}>
      <JsonLd data={pageJsonLd(script)} />
      <a
        href="#sadrzaj"
        className="sr-only z-[70] rounded-xl bg-ink px-4 py-3 font-black text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        {c.skip}
      </a>
      <Header c={c} script={script} />
      <main id="sadrzaj">
        <Hero c={c} />
        <Concerns c={c} />
        <Services c={c} />
        <Steps c={c} />
        <About c={c} />
        <Faq c={c} />
        <Contact c={c} script={script} />
      </main>
      <Footer c={c} script={script} />
      <StickyBar labels={c.sticky} whatsappText={c.hero.whatsappText} />
    </div>
  );
}
