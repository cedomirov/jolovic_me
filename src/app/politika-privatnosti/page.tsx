import { PrivacyPage } from "@/components/PrivacyPage";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata("lat", "privacy");

export default function Page() {
  return <PrivacyPage script="lat" />;
}
