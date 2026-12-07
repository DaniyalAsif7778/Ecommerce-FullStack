"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { ProductCard } from "@/components/product-card";
import { SectionHeading } from "@/components/section-heading";
import {
  RoundArrow,
  SectionDivider,
  Timer,
} from "@/components/section-controls";
import { Button } from "@/components/ui/button";
import { flashSaleProducts } from "@/data/products";
import { useCarouselWindow } from "@/hooks/use-carousel-window";

export function FlashSalesSection() {
  const carousel = useCarouselWindow(flashSaleProducts, 4);
  return (
    <section className="max-w-storefront mx-auto px-4 pt-16 sm:px-6 sm:pt-20 lg:px-6 lg:pt-28 xl:px-0">
      <div className="mb-8 flex flex-col gap-6 md:mb-10 md:flex-row md:items-end md:justify-between">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:gap-10">
          <SectionHeading eyebrow="Today’s" title="Flash Sales" />
          <div
            aria-label="Sale ends in 03 hours 23 minutes 19 seconds"
            className="font-display flex items-center gap-2"
          >
            <Timer label="Days" value="03" />
            <span className="text-brand pb-4 text-2xl font-semibold">:</span>
            <Timer label="Hours" value="23" />
            <span className="text-brand pb-4 text-2xl font-semibold">:</span>
            <Timer label="Minutes" value="19" />
          </div>
        </div>
        <div className="hidden gap-2 md:flex">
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
      <SectionDivider />
    </section>
  );
}
