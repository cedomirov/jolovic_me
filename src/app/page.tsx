import { Landing } from "@/components/Landing";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata("lat", "home");

export default function Page() {
  return <Landing script="lat" />;
}
