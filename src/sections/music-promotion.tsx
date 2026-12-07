import Image from "next/image";
import Link from "next/link";

import { figmaAssets } from "@/lib/figma-assets";

export function MusicPromotion() {
  return (
    <section className="bg-ink text-surface-inverse max-w-storefront mx-auto mt-16 grid overflow-hidden sm:mt-24 lg:mt-28 lg:w-[calc(100%-3rem)] lg:min-h-[500px] lg:grid-cols-2">
      <div className="relative z-10 flex flex-col items-start justify-center p-6 sm:p-10 lg:p-14">
        <p className="text-success text-sm font-semibold">Categories</p>
        <h2 className="font-display mt-4 max-w-[460px] text-3xl leading-tight font-semibold tracking-[0.04em] sm:text-4xl">
          Enhance Your Music Experience
        </h2>
        <div className="mt-7 flex gap-3 sm:gap-5">
          {[
            ["23", "Hours"],
            ["05", "Days"],
            ["59", "Minutes"],
            ["35", "Seconds"],
          ].map(([value, label]) => (
            <div
              key={label}
              className="bg-surface-inverse text-ink flex size-[58px] flex-col items-center justify-center rounded-full"
            >
              <span className="font-display text-base leading-5 font-semibold">
                {value}
              </span>
              <span className="text-[10px]">{label}</span>
            </div>
          ))}
        </div>
        <Link
          href="/explore?category=Electronics"
          className="bg-success text-ink mt-8 inline-flex min-h-12 items-center justify-center rounded-md px-10 text-sm font-medium transition-opacity hover:opacity-85"
        >
          Buy Now!
        </Link>
      </div>
      <div className="relative min-h-[260px] overflow-hidden sm:min-h-[360px] lg:min-h-full">
        <Image
          src={figmaAssets.promoEllipse}
          alt=""
          width={504}
          height={500}
          className="absolute top-0 right-0 opacity-80"
        />
        <Image
          src={figmaAssets.promoSpeaker}
          alt="Black portable speaker"
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="relative z-10 object-contain p-5 sm:p-8"
        />
      </div>
    </section>
  );
}
