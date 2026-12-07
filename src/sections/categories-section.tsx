"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { RoundArrow, SectionDivider } from "@/components/section-controls";
import { SectionHeading } from "@/components/section-heading";
import { figmaAssets } from "@/lib/figma-assets";
import { useCarouselWindow } from "@/hooks/use-carousel-window";

const categories = [
  { name: "Phones", image: figmaAssets.catPhone },
  { name: "Computers", image: figmaAssets.catComputer },
  { name: "SmartWatch", image: figmaAssets.catSmartwatch },
  { name: "Camera", image: figmaAssets.catCamera, active: true },
  { name: "HeadPhones", image: figmaAssets.catHeadphone },
  { name: "Gaming", image: figmaAssets.catGamepad },
];

export function CategoriesSection() {
  const carousel = useCarouselWindow(categories, categories.length);
  return (
    <section className="max-w-storefront mx-auto px-4 pt-16 sm:px-6 sm:pt-20 lg:px-6 lg:pt-20 xl:px-0">
      <div className="mb-8 flex items-end justify-between md:mb-10">
        <SectionHeading eyebrow="Categories" title="Browse By Category" />
        <div className="hidden gap-2 sm:flex">
          <RoundArrow label="Previous categories" onClick={carousel.previous}>
            <ArrowLeft />
          </RoundArrow>
          <RoundArrow label="Next categories" onClick={carousel.next}>
            <ArrowRight />
          </RoundArrow>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6 lg:gap-5">
        {carousel.visibleItems.map((category) => (
          <Link
            key={category.name}
            href={`/explore?category=${encodeURIComponent(category.name)}`}
            className={`border-border hover:border-brand hover:bg-brand hover:text-primary-foreground flex aspect-[170/145] flex-col items-center justify-center gap-3 rounded-md border transition-colors ${category.active ? "border-brand bg-brand text-primary-foreground" : "bg-background text-ink"}`}
          >
            <Image src={category.image} alt="" width={56} height={56} />
            <span className="text-sm sm:text-base">{category.name}</span>
          </Link>
        ))}
      </div>
      <SectionDivider />
    </section>
  );
}
