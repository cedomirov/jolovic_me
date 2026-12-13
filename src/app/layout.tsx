import type { Metadata, Viewport } from "next";
import { Caveat, Nunito } from "next/font/google";
import "./globals.css";
import { Tracking } from "@/components/Tracking";
import { getCopy } from "@/content/copy";
import { site } from "@/content/site";

const nunito = Nunito({
  subsets: ["latin", "latin-ext", "cyrillic"],
  variable: "--font-nunito",
  display: "swap",
});

const caveat = Caveat({
  weight: "700",
  subsets: ["latin", "latin-ext", "cyrillic"],
  variable: "--font-caveat",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  applicationName: site.shortName,
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#fff8f0",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="sr" className={`${nunito.variable} ${caveat.variable}`}>
      <body className="min-h-screen antialiased">
        {children}
        <Tracking copy={{ lat: getCopy("lat").consent, cir: getCopy("cir").consent }} />
      </body>
    </html>
  );
}
