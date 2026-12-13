import type { MetadataRoute } from "next";
import { paths } from "@/content/copy";
import { site } from "@/content/site";

const abs = (path: string) => new URL(path, site.url).toString();

/** Both pages in both scripts, each pointing at its other-script twin. */
export default function sitemap(): MetadataRoute.Sitemap {
  return (["home", "privacy"] as const).flatMap((page) =>
    (["lat", "cir"] as const).map((script) => ({
      url: abs(paths[page][script]),
      changeFrequency: page === "home" ? ("monthly" as const) : ("yearly" as const),
      priority: page === "home" ? (script === "lat" ? 1 : 0.9) : 0.2,
      alternates: { languages: { "sr-Latn": abs(paths[page].lat), "sr-Cyrl": abs(paths[page].cir) } },
    })),
  );
}
