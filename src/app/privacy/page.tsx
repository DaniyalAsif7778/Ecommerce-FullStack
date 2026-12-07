import { informationPages } from "@/data/info-pages";
import { InformationPage } from "@/sections/information-page";

export default function PrivacyPage() {
  return <InformationPage data={informationPages.privacy} />;
}
