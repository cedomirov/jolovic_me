import { getCopy } from "@/content/copy";
import { ogSize, renderOgImage } from "@/lib/og";

export const alt = getCopy("cir").meta.ogAlt;
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOgImage("cir");
}
