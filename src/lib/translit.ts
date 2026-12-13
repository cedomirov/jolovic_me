/**
 * Serbian Latin → Cyrillic transliteration.
 *
 * Serbian is written one-to-one in both scripts, so the Cyrillic site is
 * generated from the Latin copy. Brand names, links and e-mail addresses are
 * left in Latin, as Serbian Cyrillic texts normally do.
 */

const SINGLE: Record<string, string> = {
  a: "а", b: "б", c: "ц", č: "ч", ć: "ћ", d: "д", đ: "ђ", e: "е", f: "ф", g: "г",
  h: "х", i: "и", j: "ј", k: "к", l: "л", m: "м", n: "н", o: "о", p: "п", r: "р",
  s: "с", š: "ш", t: "т", u: "у", v: "в", z: "з", ž: "ж",
};

const DIGRAPHS: Record<string, string> = { lj: "љ", nj: "њ", dž: "џ" };

// Words where "nj" / "dž" are two separate letters, not one.
const SPLIT_DIGRAPH = [/^(i)(nj)ekc/i, /^(ko)(nj)unk/i, /^(va)(nj)ezi/i, /^(na)(dž)/i, /^(po)(dž)/i];

// Kept in Latin: links, e-mail, handles and brand names.
const KEEP =
  /(https?:\/\/\S+|[\w.+-]+@[\w-]+\.[\w.]+|@[\w.]+|\b(?:Google Analytics|Google Ads|Viber|WhatsApp|Instagram|Google|Meta|Facebook|Zoom|DigitalOcean)\p{L}*)/gu;

function isUpper(ch: string) {
  return ch !== ch.toLowerCase();
}

function convertWord(word: string): string {
  let out = "";
  let i = 0;
  let splitAt = -1;
  for (const re of SPLIT_DIGRAPH) {
    const m = word.match(re);
    if (m) {
      splitAt = m[1].length;
      break;
    }
  }
  while (i < word.length) {
    const pair = word.slice(i, i + 2);
    const lowerPair = pair.toLowerCase();
    if (i !== splitAt && DIGRAPHS[lowerPair]) {
      const cyr = DIGRAPHS[lowerPair];
      out += isUpper(pair[0]) ? cyr.toUpperCase() : cyr;
      i += 2;
      continue;
    }
    const ch = word[i];
    const cyr = SINGLE[ch.toLowerCase()];
    out += cyr ? (isUpper(ch) ? cyr.toUpperCase() : cyr) : ch;
    i += 1;
  }
  return out;
}

export function toCyrillic(text: string): string {
  return (
    text
      .split(KEEP)
      .map((part, idx) => (idx % 2 === 1 ? part : part.replace(/[\p{L}]+/gu, convertWord)))
      .join("")
      // "10–19 h" (sati) is written "10–19 ч" in Cyrillic.
      .replace(/(\d) х(?!\p{L})/gu, "$1 ч")
  );
}

/** Transliterate every string inside a plain object or array. */
export function deepToCyrillic<T>(value: T): T {
  if (typeof value === "string") return toCyrillic(value) as T;
  if (Array.isArray(value)) return value.map(deepToCyrillic) as T;
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([k, v]) => [k, k === "href" || k === "id" ? v : deepToCyrillic(v)]),
    ) as T;
  }
  return value;
}
