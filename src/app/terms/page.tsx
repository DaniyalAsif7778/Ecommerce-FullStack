import { informationPages } from "@/data/info-pages";
import { InformationPage } from "@/sections/information-page";

export default function TermsPage() {
  return <InformationPage data={informationPages.terms} />;
}
