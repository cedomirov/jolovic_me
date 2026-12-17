import type { Metadata } from "next";
import { getCopy, paths, type Script } from "@/content/copy";
import { instagramLink, mapsLink, site } from "@/content/site";

const abs = (path: string) => new URL(path, site.url).toString();
const ogImagePath = { lat: "/opengraph-image", cir: "/cir/opengraph-image" } as const;

/** Title, description, canonical and Latin/Cyrillic alternates for one page. */
export function buildMetadata(script: Script, page: "home" | "privacy"): Metadata {
  const c = getCopy(script);
  const p = paths[page];
  const title = page === "home" ? c.meta.title : `${c.privacy.title} | ${c.place.name}`;
  const description = page === "home" ? c.meta.description : c.privacy.description;
  return {
    title,
    description,
    alternates: {
      canonical: p[script],
      languages: { "sr-Latn": p.lat, "sr-Cyrl": p.cir, "x-default": p.lat },
    },
    openGraph: {
      type: "website",
      locale: "sr_RS",
      url: p[script],
      siteName: c.place.name,
      title: page === "home" ? c.meta.ogTitle : title,
      description: page === "home" ? c.meta.ogDescription : description,
      // The home pages get their image from opengraph-image.tsx; the privacy pages borrow it.
      ...(page === "privacy" && {
        images: [{ url: ogImagePath[script], width: 1200, height: 630, alt: c.meta.ogAlt }],
      }),
    },
    twitter: { card: "summary_large_image" },
  };
}

/** One schema.org graph: the center, its founder, the page and the FAQ. */
export function pageJsonLd(script: Script) {
  const c = getCopy(script);
  const pageUrl = abs(paths.home[script]);
  const centerId = `${site.url}/#centar`;
  const founderId = `${site.url}/#osnivacica`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalBusiness",
        "@id": centerId,
        name: c.place.name,
        alternateName: site.shortName,
        description: c.meta.description,
        url: pageUrl,
        image: abs(ogImagePath[script]),
        logo: abs("/icon.svg"),
        telephone: site.phone.e164,
        email: site.email,
        address: {
          "@type": "PostalAddress",
          streetAddress: c.place.street,
          addressLocality: c.place.city,
          postalCode: site.address.zip,
          addressCountry: site.address.country,
        },
        geo: { "@type": "GeoCoordinates", latitude: site.geo.latitude, longitude: site.geo.longitude },
        hasMap: mapsLink,
        areaServed: site.nearby.map((name) => ({ "@type": "Place", name })),
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: site.hours.days,
            opens: site.hours.opens,
            closes: site.hours.closes,
          },
        ],
        medicalSpecialty: ["SpeechPathology", "Pediatric"],
        knowsAbout: c.services.items.map((s) => s.title),
        founder: { "@id": founderId },
        sameAs: [instagramLink, mapsLink],
      },
      {
        "@type": "Person",
        "@id": founderId,
        name: site.founder.name,
        jobTitle: site.founder.role,
        alumniOf: { "@type": "CollegeOrUniversity", name: site.founder.school },
        worksFor: { "@id": centerId },
      },
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#stranica`,
        url: pageUrl,
        name: c.meta.title,
        inLanguage: script === "cir" ? "sr-Cyrl" : "sr-Latn",
        about: { "@id": centerId },
        isPartOf: { "@type": "WebSite", "@id": `${site.url}/#sajt`, name: site.shortName, url: site.url },
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#pitanja`,
        inLanguage: script === "cir" ? "sr-Cyrl" : "sr-Latn",
        mainEntity: c.faq.items.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
}
