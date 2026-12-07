import { StorefrontFooter } from "@/components/storefront-footer";
import { StorefrontHeader } from "@/components/storefront-header";
import { BenefitsStrip } from "@/sections/benefits-strip";
import { MusicPromotion } from "@/sections/music-promotion";
import { NewArrivalsSection } from "@/sections/new-arrivals-section";
import { BestSellingSection } from "@/sections/best-selling-section";
import { CategoriesSection } from "@/sections/categories-section";
import { ExploreProductsSection } from "@/sections/explore-products-section";
import { FlashSalesSection } from "@/sections/flash-sales-section";
import { HomeHero } from "@/sections/home-hero";

export function HomePage() {
  return (
    <>
      <StorefrontHeader />
      <main>
        <HomeHero />
        <FlashSalesSection />
        <CategoriesSection />
        <BestSellingSection />
        <MusicPromotion />
        <ExploreProductsSection />
        <NewArrivalsSection />
        <BenefitsStrip />
      </main>
      <StorefrontFooter />
    </>
  );
}
