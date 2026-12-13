import type { Copy, Script } from "@/content/copy";
import { otherScript, paths, switchLabel } from "@/content/copy";
import { site } from "@/content/site";
import { LogoMark, PhoneIcon } from "./icons";
import { CallLink, Container } from "./ui";

/** Pill that switches between Latin and Cyrillic; the current script is filled. */
function ScriptSwitch({ script, href }: { script: Script; href: string }) {
  const seg = "rounded-full px-2 py-1 lg:px-2.5 lg:py-[5px]";
  return (
    <a
      href={href}
      hrefLang={script === "lat" ? "sr-Cyrl" : "sr-Latn"}
      aria-label={switchLabel[script]}
      className="inline-flex rounded-full border-2 border-ink/15 bg-white p-0.5 text-xs font-black"
    >
      <span className={`${seg} ${script === "lat" ? "bg-ink text-white" : "text-ink-soft"}`}>LAT</span>
      <span className={`${seg} ${script === "cir" ? "bg-ink text-white" : "text-ink-soft"}`}>ЋИР</span>
    </a>
  );
}

/** On the privacy page `onHome` is false, so menu links lead back to the home page sections. */
export function Header({ c, script, switchHref, onHome = true }: { c: Copy; script: Script; switchHref?: string; onHome?: boolean }) {
  const home = paths.home[script];
  const base = onHome ? "" : home;
  const nav = [
    { href: `${base}#usluge`, label: c.nav.services },
    { href: `${base}#konsultacija`, label: c.nav.consult },
    { href: `${base}#o-centru`, label: c.nav.about },
    { href: `${base}#kontakt`, label: c.nav.contact },
  ];
  return (
    <header className="relative z-10 border-b border-ink/[.06]">
      <Container className="flex h-[68px] items-center justify-between gap-2 lg:h-[76px] lg:gap-4">
        <a href={home} aria-label={c.header.homeAria} className="flex items-center gap-[9px] lg:gap-2.5">
          <LogoMark className="size-[38px] lg:size-11" />
          <span className="leading-none">
            <span className="block text-[21px] font-black tracking-[-.01em] lg:text-2xl">{c.header.brand}</span>
            <span className="mt-[3px] block text-xs leading-[1.2] font-bold text-ink-soft lg:text-[13px]">
              <span className="whitespace-nowrap">{c.header.taglineTop}</span>
              <br className="lg:hidden" /> {c.header.taglineBottom}
            </span>
          </span>
        </a>

        <nav aria-label={c.nav.label} className="hidden gap-[30px] text-[15px] font-extrabold lg:flex">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="hover:text-coral-deep">
              {n.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <ScriptSwitch script={script} href={switchHref ?? paths.home[otherScript(script)]} />
          <CallLink
            placement="header"
            label={c.header.callAria}
            className="grid size-11 place-items-center rounded-full border-2 border-ink bg-coral text-ink shadow-pop-sm lg:flex lg:size-auto lg:gap-2 lg:px-4 lg:py-[9px] lg:text-[15px] lg:font-black"
          >
            <PhoneIcon className="size-[18px]" />
            <span className="hidden lg:inline">{site.phone.display}</span>
          </CallLink>
        </div>
      </Container>
    </header>
  );
}
