import Image from "next/image";
import Link from "next/link";

import { SectionHeading } from "@/components/section-heading";
import { figmaAssets } from "@/lib/figma-assets";

const newArrivals = [
  {
    title: "PlayStation 5",
    description: "Black and White version of the PS5 coming out on sale.",
    image: figmaAssets.newPs5,
    className: "row-span-2 min-h-[440px] sm:min-h-[600px]",
  },
  {
    title: "Women’s Collections",
    description: "Featured woman collections that give you another vibe.",
    image: figmaAssets.newWoman,
    className: "min-h-[260px]",
  },
  {
    title: "Speakers",
    description: "Amazon wireless speakers",
    image: figmaAssets.newSpeaker,
    className: "min-h-[250px]",
  },
  {
    title: "Perfume",
    description: "GUCCI INTENSE OUD EDP",
    image: figmaAssets.newPerfume,
    className: "min-h-[250px]",
  },
];

export function NewArrivalsSection() {
  return (
    <section className="max-w-storefront mx-auto px-4 pt-16 sm:px-6 sm:pt-24 lg:px-6 xl:px-0">
      <SectionHeading eyebrow="Featured" title="New Arrival" />
      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-10 lg:grid-cols-4 lg:grid-rows-2 lg:gap-7">
        {newArrivals.map((item, index) => (
          <article
            key={item.title}
            className={`group bg-ink text-surface-inverse relative isolate overflow-hidden rounded-md ${item.className} ${index === 0 ? "lg:col-span-2" : index === 1 ? "lg:col-span-2" : ""}`}
          >
            <Image
              src={item.image}
              alt=""
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 570px"
              className="object-contain object-right-bottom transition-transform duration-300 group-hover:scale-[1.02]"
            />
            <div className="from-ink/90 via-ink/20 absolute inset-0 bg-gradient-to-t to-transparent" />
            <div className="absolute bottom-6 left-6 z-10 max-w-[255px] sm:bottom-8 sm:left-8">
              <h3 className="font-display text-xl font-semibold tracking-[0.03em] sm:text-2xl">
                {item.title}
              </h3>
              <p className="text-surface-inverse/90 mt-2 text-sm leading-5">
                {item.description}
              </p>
              <Link
                href="/explore"
                className="mt-3 inline-block text-sm font-medium underline underline-offset-4"
              >
                Shop Now
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
