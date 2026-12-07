import Link from "next/link";

import { ProductCard } from "@/components/product-card";
import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";
import { bestSellingProducts } from "@/data/products";

export function BestSellingSection() {
  return (
    <section className="max-w-storefront mx-auto px-4 pt-16 sm:px-6 sm:pt-20 lg:px-6 xl:px-0">
      <div className="mb-8 flex items-end justify-between md:mb-10">
        <SectionHeading eyebrow="This Month" title="Best Selling Products" />
        <Button asChild className="hidden h-12 px-8 sm:inline-flex">
          <Link href="/explore">View All</Link>
        </Button>
      </div>
      <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-4 lg:gap-7">
        {bestSellingProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      <div className="mt-8 flex justify-center sm:hidden">
        <Button asChild>
          <Link href="/explore">View All</Link>
        </Button>
      </div>
    </section>
  );
}
