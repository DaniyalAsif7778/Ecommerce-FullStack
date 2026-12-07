import { faqItems } from "@/data/info-pages";
import { FAQPage } from "@/sections/information-page";

export default function FAQRoute() {
  return <FAQPage items={faqItems} />;
}
