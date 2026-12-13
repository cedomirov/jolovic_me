import { Landing } from "@/components/Landing";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata("cir", "home");

export default function Page() {
  return <Landing script="cir" />;
}
