import Image from "next/image";
import Link from "next/link";

import { figmaAssets } from "@/lib/figma-assets";
import { departmentCategories as departments } from "@/data/categories";

export function HomeHero() {
  return (
    <section className="max-w-storefront mx-auto grid gap-6 px-4 pt-5 sm:px-6 lg:grid-cols-[217px_minmax(0,1fr)] lg:gap-8 lg:px-6 lg:pt-10 xl:px-0">
      <nav
        aria-label="Shop by department"
        className="border-border hidden border-r pr-5 lg:block"
      >
        <ul className="flex flex-col gap-4 py-1 text-sm">
          {departments.map((department, index) => (
            <li key={department}>
              <Link
                href={`/explore?category=${encodeURIComponent(department)}`}
                className="group hover:text-brand flex items-center justify-between gap-2 transition-colors"
              >
                {department}
                {index < 2 && (
                  <span aria-hidden="true" className="text-lg leading-none">
                    ›
                  </span>
                )}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="bg-ink text-surface-inverse relative isolate flex min-h-[320px] overflow-hidden sm:min-h-[360px] lg:min-h-[344px]">
        <div className="relative z-10 flex w-full flex-col justify-center p-6 sm:p-10 lg:w-[43%] lg:px-16">
          <div className="mb-6 flex items-center gap-4">
            <Image src={figmaAssets.heroApple} alt="" width={40} height={49} />
            <span className="text-sm sm:text-base">iPhone 14 Series</span>
          </div>
          <h1 className="font-display text-[clamp(2.25rem,5vw,3rem)] leading-[1.15] font-semibold tracking-[0.04em]">
            Up to 10% off Voucher
          </h1>
          <Link
            href="/explore?category=Electronics"
            className="mt-7 inline-flex w-fit items-center gap-2 text-sm font-medium underline underline-offset-4"
          >
            Shop Now
            <Image src={figmaAssets.heroArrow} alt="" width={22} height={22} />
          </Link>
        </div>
        <div className="absolute inset-y-0 right-0 w-[75%] opacity-40 sm:opacity-70 lg:w-[62%] lg:opacity-100">
          <Image
            src={figmaAssets.heroIphone}
            alt="iPhone 14 in a dark studio"
            fill
            priority
            sizes="(max-width: 768px) 75vw, 62vw"
            className="object-contain object-right"
          />
        </div>
        <Image
          src={figmaAssets.heroPagination}
          alt="Slide 3 of 5"
          width={110}
          height={14}
          className="absolute bottom-4 left-1/2 z-10 -translate-x-1/2 sm:bottom-5"
        />
      </div>
    </section>
  );
}
