import Image from "next/image";

import { figmaAssets } from "@/lib/figma-assets";

const benefits = [
  {
    title: "FREE AND FAST DELIVERY",
    body: "Free delivery for all orders over $140",
    image: figmaAssets.serviceDelivery,
  },
  {
    title: "24/7 CUSTOMER SERVICE",
    body: "Friendly 24/7 customer support",
    image: figmaAssets.serviceSupport,
  },
  {
    title: "MONEY BACK GUARANTEE",
    body: "We return money within 30 days",
    image: figmaAssets.serviceGuarantee,
  },
];

export function BenefitsStrip() {
  return (
    <section className="max-w-storefront mx-auto grid gap-10 px-4 py-16 sm:grid-cols-3 sm:px-6 sm:py-20 lg:px-6 lg:py-24 xl:px-0">
      {benefits.map((benefit) => (
        <div
          key={benefit.title}
          className="flex flex-col items-center text-center"
        >
          <div className="bg-ink ring-secondary grid size-20 place-items-center rounded-full ring-8">
            <Image src={benefit.image} alt="" width={40} height={40} />
          </div>
          <h2 className="font-display mt-6 text-base font-semibold sm:text-lg">
            {benefit.title}
          </h2>
          <p className="text-subtle-ink mt-2 text-sm">{benefit.body}</p>
        </div>
      ))}
    </section>
  );
}
