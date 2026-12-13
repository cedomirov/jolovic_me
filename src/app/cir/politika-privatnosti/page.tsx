import { PrivacyPage } from "@/components/PrivacyPage";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata("cir", "privacy");

export default function Page() {
  return <PrivacyPage script="cir" />;
}
