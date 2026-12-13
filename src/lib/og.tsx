import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { getCopy, type Script } from "@/content/copy";
import { site } from "@/content/site";

export const ogSize = { width: 1200, height: 630 };

const INK = "#2a2356";
// Satori (the renderer) needs explicit boxes: it does not support `inset`.
const layer = { position: "absolute", top: 0, left: 0, width: 392, height: 490, borderRadius: 40 } as const;
const asset = (path: string) => readFile(join(process.cwd(), "src/assets", path));

/** The link preview shown when the page is shared (Viber, WhatsApp, Facebook…). */
export async function renderOgImage(script: Script) {
  const c = getCopy(script);
  const [nunito800, nunito900, caveat, hero] = await Promise.all([
    asset("fonts/Nunito-800.ttf"),
    asset("fonts/Nunito-900.ttf"),
    asset("fonts/Caveat-700.ttf"),
    asset("images/og-hero.jpg"),
  ]);
  const heroSrc = `data:image/jpeg;base64,${hero.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#fff8f0",
          color: INK,
          fontFamily: "Nunito",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div style={{ position: "absolute", top: -120, left: -100, width: 340, height: 340, borderRadius: 999, background: "#fff1cc" }} />
        <div style={{ position: "absolute", bottom: -160, right: 260, width: 360, height: 360, borderRadius: 999, background: "#d6f5ee" }} />

        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 0 0 72px", width: 720 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <svg width="56" height="56" viewBox="0 0 48 48">
              <path
                d="M24 4C12.4 4 4 11.6 4 21.5c0 5.4 2.5 10 6.6 13.2L9 43.5l9.4-5.3c1.8.4 3.7.6 5.6.6 11.6 0 20-7.6 20-17.3S35.6 4 24 4Z"
                fill="#ff6b57"
              />
              <circle cx="15.5" cy="21.5" r="3" fill="#fff" />
              <circle cx="24" cy="21.5" r="3" fill="#ffc23d" />
              <circle cx="32.5" cy="21.5" r="3" fill="#fff" />
            </svg>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: 34, fontWeight: 900, lineHeight: 1 }}>{c.header.brand}</span>
              <span style={{ fontSize: 19, fontWeight: 800, color: "#5b5580", marginTop: 4 }}>
                {`${c.header.taglineTop} ${c.header.taglineBottom}`}
              </span>
            </div>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", fontSize: 62, fontWeight: 900, lineHeight: 1.06, letterSpacing: -1.5, marginTop: 34 }}>
            <span>{c.hero.titleBefore.trim()}&nbsp;</span>
            <span style={{ backgroundImage: "linear-gradient(transparent 58%, #ffc23d 58%, #ffc23d 92%, transparent 92%)" }}>
              {c.hero.titleMark}
            </span>
          </div>

          <div style={{ fontFamily: "Caveat", fontSize: 40, color: "#c0341f", marginTop: 14 }}>{c.hero.slogan}</div>

          <div style={{ display: "flex", gap: 14, marginTop: 30 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                padding: "14px 24px",
                borderRadius: 18,
                border: `4px solid ${INK}`,
                background: "#ff6b57",
                boxShadow: `0 5px 0 ${INK}`,
                fontSize: 30,
                fontWeight: 900,
                whiteSpace: "nowrap",
                flexShrink: 0,
              }}
            >
              {site.phone.display}
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                padding: "14px 22px",
                borderRadius: 18,
                background: "#d6f5ee",
                color: "#0b6f60",
                fontSize: 22,
                fontWeight: 900,
                whiteSpace: "nowrap",
              }}
            >
              {`${c.hero.sticker[0]} ${c.hero.sticker[1]} ${c.hero.sticker[2]}`}
            </div>
          </div>
        </div>

        <div style={{ display: "flex", position: "absolute", top: 70, right: 80, width: 392, height: 490 }}>
          <div style={{ ...layer, background: "#22b8a0", transform: "translate(14px, 10px) rotate(6deg)" }} />
          <div style={{ ...layer, background: "#ffc23d", transform: "translateX(-12px) rotate(-3deg)" }} />
          {/* eslint-disable-next-line @next/next/no-img-element -- rendered to a PNG, not a web page */}
          <img
            src={heroSrc}
            alt=""
            width={392}
            height={490}
            style={{ ...layer, border: `5px solid ${INK}`, objectFit: "cover" }}
          />
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Nunito", data: nunito800, weight: 800, style: "normal" },
        { name: "Nunito", data: nunito900, weight: 900, style: "normal" },
        { name: "Caveat", data: caveat, weight: 700, style: "normal" },
      ],
    },
  );
}
