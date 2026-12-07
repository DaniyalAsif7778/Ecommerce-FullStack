"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { ProductCard } from "@/components/product-card";
import { RoundArrow } from "@/components/section-controls";
import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";
import { products } from "@/data/products";
import { useCarouselWindow } from "@/hooks/use-carousel-window";

export function ExploreProductsSection() {
  const carousel = useCarouselWindow(products.slice(8), 8);
  return (
    <section className="max-w-storefront mx-auto px-4 pt-16 sm:px-6 sm:pt-24 lg:px-6 xl:px-0">
      <div className="mb-8 flex items-end justify-between md:mb-10">
        <SectionHeading eyebrow="Our Products" title="Explore Our Products" />
        <div className="hidden gap-2 sm:flex">
          <RoundArrow label="Previous products" onClick={carousel.previous}>
            <ArrowLeft />
          </RoundArrow>
          <RoundArrow label="Next products" onClick={carousel.next}>
            <ArrowRight />
          </RoundArrow>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-4 lg:gap-7">
        {carousel.visibleItems.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      <div className="mt-10 flex justify-center sm:mt-12">
        <Button asChild className="h-12 px-10">
          <Link href="/explore">View All Products</Link>
        </Button>
      </div>
    </section>
  );
}
