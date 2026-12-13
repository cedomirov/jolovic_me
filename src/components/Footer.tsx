import type { Copy, Script } from "@/content/copy";
import { otherScript, paths, switchLabel } from "@/content/copy";
import { instagramLink, mailLink, site, tel } from "@/content/site";
import { CookieSettingsLink } from "./Tracking";
import { Container } from "./ui";

/** `stickyBar`: leave room under the footer for the phone contact bar. */
export function Footer({
  c,
  script,
  switchHref,
  stickyBar = true,
}: {
  c: Copy;
  script: Script;
  switchHref?: string;
  stickyBar?: boolean;
}) {
  const sep = <span aria-hidden className="hidden lg:inline"> · </span>;
  return (
    <footer className={`bg-night pt-8 ${stickyBar ? "pb-[104px]" : "pb-8"} text-[13px] leading-[1.7] font-bold text-white/70 lg:py-8 lg:text-sm`}>
      <Container className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between lg:gap-6">
        <p>
          <strong className="text-white">{c.place.name}</strong>
          <br className="lg:hidden" />
          {sep}
          {c.place.full}
          <br className="lg:hidden" />
          {sep}
          <a href={tel} data-contact="phone" data-placement="footer" className="hover:text-white">
            {site.phone.display}
          </a>{" "}
          ·{" "}
          <a href={mailLink} data-contact="email" data-placement="footer" className="hover:text-white">
            {site.email}
          </a>
          <br className="lg:hidden" />
          {sep}
          Instagram{" "}
          <a href={instagramLink} target="_blank" rel="noopener" data-contact="instagram" data-placement="footer" className="hover:text-white">
            @{site.instagram}
          </a>
        </p>
        <p className="flex shrink-0 flex-wrap gap-x-5 gap-y-1">
          <a href={paths.privacy[script]} className="text-white underline">
            {c.footer.privacy}
          </a>
          <CookieSettingsLink label={c.footer.cookies} className="text-white" />
          <a href={switchHref ?? paths.home[otherScript(script)]} hrefLang={script === "lat" ? "sr-Cyrl" : "sr-Latn"} className="text-white underline">
            {switchLabel[script]}
          </a>
          <span>© {new Date().getFullYear()}</span>
        </p>
      </Container>
    </footer>
  );
}
