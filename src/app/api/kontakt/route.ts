import { createHash } from "node:crypto";
import { getCopy } from "@/content/copy";
import { site } from "@/content/site";

/**
 * Contact form endpoint.
 *
 * 1. Checks the input (and quietly drops bots that fill the hidden field).
 * 2. E-mails the message to the center through Resend.
 * 3. If the visitor accepted cookies, reports a "Lead" to Meta's Conversions
 *    API with the same event id the browser pixel used, so Meta counts it once.
 *    Only the hashed phone number and technical data go to Meta, never the
 *    message or the child's age.
 *
 * Environment (server only):
 *   RESEND_API_KEY   required in production
 *   CONTACT_TO       where messages go (default: the center's address)
 *   CONTACT_FROM     sender, on a domain verified in Resend
 *   META_CAPI_TOKEN  optional, with NEXT_PUBLIC_META_PIXEL_ID
 */

const AGES = new Set(getCopy("lat").form.ages.map((a) => a.value).concat(getCopy("cir").form.ages.map((a) => a.value)));

// A few messages per visitor are plenty; this stops floods from one address.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) {
    for (const [key, times] of hits) if (times.every((t) => now - t >= WINDOW_MS)) hits.delete(key);
  }
  return recent.length > MAX_PER_WINDOW;
}

const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

function cookie(header: string | null, name: string) {
  const m = header?.match(new RegExp(`(?:^|;\\s*)${name}=([^;]+)`));
  return m ? decodeURIComponent(m[1]) : undefined;
}

/** Serbian numbers to international digits: "064 009 6100" → "381640096100". */
function normalizePhone(phone: string) {
  const digits = phone.replace(/\D/g, "");
  if (digits.startsWith("00")) return digits.slice(2);
  if (digits.startsWith("0")) return `381${digits.slice(1)}`;
  return digits;
}

async function sendEmail(subject: string, text: string) {
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    if (process.env.NODE_ENV !== "production") {
      console.info(`[kontakt] RESEND_API_KEY is not set, message not e-mailed:\n${subject}\n${text}`);
      return true;
    }
    console.error("[kontakt] RESEND_API_KEY is not set");
    return false;
  }
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { authorization: `Bearer ${key}`, "content-type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM || '"Contact form - jolovic.me" <contactform@jolovic.me>',
      to: (process.env.CONTACT_TO || site.email).split(",").map((s) => s.trim()),
      subject,
      text,
    }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) console.error(`[kontakt] Resend answered ${res.status}: ${await res.text().catch(() => "")}`);
  return res.ok;
}

async function sendMetaLead(req: Request, ip: string, eventId: string, phone: string, page: string) {
  const pixel = process.env.NEXT_PUBLIC_META_PIXEL_ID;
  const token = process.env.META_CAPI_TOKEN;
  if (!pixel || !token) return;
  const cookies = req.headers.get("cookie");
  const version = process.env.META_GRAPH_VERSION || "v23.0";
  try {
    const res = await fetch(`https://graph.facebook.com/${version}/${pixel}/events?access_token=${encodeURIComponent(token)}`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        data: [
          {
            event_name: "Lead",
            event_time: Math.floor(Date.now() / 1000),
            event_id: eventId,
            action_source: "website",
            event_source_url: page || site.url,
            user_data: {
              client_ip_address: ip !== "unknown" ? ip : undefined,
              client_user_agent: req.headers.get("user-agent") ?? undefined,
              fbp: cookie(cookies, "_fbp"),
              fbc: cookie(cookies, "_fbc"),
              ph: [createHash("sha256").update(normalizePhone(phone)).digest("hex")],
            },
          },
        ],
      }),
      signal: AbortSignal.timeout(5_000),
    });
    if (!res.ok) console.error(`[kontakt] Meta CAPI answered ${res.status}`);
  } catch (err) {
    console.error("[kontakt] Meta CAPI failed", err);
  }
}

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return Response.json({ ok: false, error: "bad_request" }, { status: 400 });
  }

  // Bots fill every field, people never see this one.
  if (str(body.website, 200)) return Response.json({ ok: true });

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || req.headers.get("x-real-ip") || "unknown";
  if (rateLimited(ip)) return Response.json({ ok: false, error: "too_many" }, { status: 429 });

  const name = str(body.name, 80);
  const phone = str(body.phone, 30);
  const ageRaw = str(body.age, 10);
  const age = AGES.has(ageRaw) ? ageRaw : "";
  const message = str(body.message, 1500);
  const eventId = str(body.eventId, 64);
  const page = str(body.page, 300);
  const script = body.script === "cir" ? "ćirilica" : "latinica";

  const digits = phone.replace(/\D/g, "");
  if (name.length < 2 || digits.length < 8 || digits.length > 15 || !/^[+\d\s()/.-]+$/.test(phone)) {
    return Response.json({ ok: false, error: "invalid" }, { status: 422 });
  }

  const attribution =
    body.attribution && typeof body.attribution === "object"
      ? Object.entries(body.attribution as Record<string, unknown>)
          .slice(0, 12)
          .map(([k, v]) => `${str(k, 30)}: ${str(v, 200)}`)
          .filter((line) => !line.endsWith(": "))
      : [];

  const text = [
    `Ime: ${name}`,
    `Telefon: ${phone}`,
    `Uzrast deteta: ${age || "nije navedeno"}`,
    "",
    "Poruka:",
    message || "(bez poruke)",
    "",
    "—",
    `Stranica: ${page || "nepoznato"} (${script})`,
    ...(attribution.length ? ["Izvor posete:", ...attribution.map((l) => `  ${l}`)] : []),
    `Vreme: ${new Date().toLocaleString("sr-Latn-RS", { timeZone: "Europe/Belgrade" })}`,
  ].join("\n");

  const sent = await sendEmail(`Poziv: ${name}, ${phone}`, text);
  if (!sent) return Response.json({ ok: false, error: "send_failed" }, { status: 503 });

  if (body.consent === "granted" && eventId) await sendMetaLead(req, ip, eventId, phone, page);

  return Response.json({ ok: true });
}
