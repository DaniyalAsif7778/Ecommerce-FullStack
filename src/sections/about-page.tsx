import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { StorefrontLayout } from "@/components/storefront-layout";
import { BenefitsStrip } from "@/sections/benefits-strip";
import { figmaAssets } from "@/lib/figma-assets";

const stats = [
  { value: "10.5k", label: "Sellers active on our site" },
  { value: "33k", label: "Monthly product sales", featured: true },
  { value: "45.5k", label: "Customers active on our site" },
  { value: "25k", label: "Annual gross sales" },
];

const team = [
  {
    name: "Tom Cruise",
    role: "Founder & Chairman",
    image: figmaAssets.aboutTeam46,
    position: "center 36%",
  },
  {
    name: "Emma Watson",
    role: "Managing Director",
    image: figmaAssets.aboutTeam51,
    position: "center 30%",
  },
  {
    name: "Will Smith",
    role: "Product Designer",
    image: figmaAssets.aboutTeam47,
    position: "center 34%",
  },
];

export function AboutPage() {
  return (
    <StorefrontLayout mainClassName="pt-8 pb-0 sm:pt-10 lg:pt-20 lg:pb-0">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "About" }]} />

      <section className="mt-10 grid items-center gap-10 lg:mt-16 lg:grid-cols-[525px_minmax(0,1fr)] lg:gap-[75px]">
        <div className="max-w-[525px] lg:py-12">
          <h1 className="font-display text-4xl font-medium tracking-wide sm:text-5xl">
            Our Story
          </h1>
          <div className="mt-8 space-y-6 text-sm leading-7 sm:text-base sm:leading-7">
            <p>
              Launched in 2015, Exclusive is South Asia’s premier online
              shopping marketplace with an active presence in Bangladesh.
              Supported by a wide range of tailored marketing, data and service
              solutions, Exclusive has 10,500 sellers and 300 brands and serves
              3 million customers across the region.
            </p>
            <p>
              Exclusive has more than 1 million products to offer, growing at a
              very fast rate. Exclusive offers a diverse assortment in
              categories ranging from consumer.
            </p>
          </div>
        </div>
        <div className="relative -mx-4 aspect-[1.38] overflow-hidden bg-[#f6e9eb] sm:-mx-6 lg:mx-0 lg:aspect-[705/609] lg:min-h-[500px] xl:w-[calc(100%+135px)]">
          <Image
            src={figmaAssets.aboutShoppers}
            alt="Two shoppers sharing a moment while shopping"
            fill
            priority
            sizes="(min-width: 1280px) 705px, (min-width: 1024px) 55vw, 100vw"
            className="object-cover"
          />
        </div>
      </section>

      <section
        aria-label="Exclusive in numbers"
        className="mt-14 grid grid-cols-2 gap-4 sm:mt-20 sm:grid-cols-4 sm:gap-[30px]"
      >
        {stats.map((stat) => (
          <article
            key={stat.label}
            className={`flex min-h-[170px] flex-col items-center justify-center border px-3 py-6 text-center transition-colors sm:min-h-[230px] sm:px-5 ${
              stat.featured
                ? "border-brand bg-brand text-white shadow-[0_2px_10px_rgba(0,0,0,0.08)]"
                : "text-ink hover:border-brand hover:bg-brand border-black/30 bg-white hover:text-white"
            }`}
          >
            <span className="font-display text-2xl font-semibold sm:text-[32px] sm:leading-10">
              {stat.value}
            </span>
            <span className="mt-3 max-w-[170px] text-xs leading-5 sm:text-sm">
              {stat.label}
            </span>
          </article>
        ))}
      </section>

      <section className="mt-20 sm:mt-[140px]" aria-labelledby="team-heading">
        <h2 id="team-heading" className="sr-only">
          Meet our team
        </h2>
        <div className="grid gap-10 sm:grid-cols-3 sm:gap-[30px]">
          {team.map((member) => (
            <article key={member.name} className="min-w-0">
              <div className="relative h-[360px] overflow-hidden bg-[#f5f5f5] sm:h-[430px]">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  sizes="(min-width: 640px) 370px, 100vw"
                  style={{ objectPosition: member.position }}
                  className="object-contain object-bottom"
                />
              </div>
              <h3 className="font-display mt-6 text-2xl font-medium sm:text-[32px]">
                {member.name}
              </h3>
              <p className="mt-2 text-sm">{member.role}</p>
              <div
                className="mt-4 flex items-center gap-4"
                aria-label={`${member.name} social links`}
              >
                <Link
                  href="#team-heading"
                  aria-label={`${member.name} on X`}
                  className="text-ink hover:text-brand"
                >
                  𝕏
                </Link>
                <Link
                  href="#team-heading"
                  aria-label={`${member.name} on Instagram`}
                  className="text-ink hover:text-brand text-sm"
                >
                  ◎
                </Link>
                <Link
                  href="#team-heading"
                  aria-label={`${member.name} on LinkedIn`}
                  className="text-ink hover:text-brand text-xs font-semibold"
                >
                  in
                </Link>
                <Link
                  href="#team-heading"
                  aria-label={`${member.name} on Facebook`}
                  className="text-ink hover:text-brand text-sm font-semibold"
                >
                  f
                </Link>
              </div>
            </article>
          ))}
        </div>
        <div
          className="mt-10 flex justify-center gap-3"
          aria-label="Team carousel pages"
        >
          <span className="bg-ink/30 size-3 rounded-full" />
          <span
            className="bg-brand ring-brand/25 size-3 rounded-full ring-2 ring-offset-2"
            aria-current="true"
          />
          <span className="bg-ink/30 size-3 rounded-full" />
          <span className="bg-ink/30 size-3 rounded-full" />
          <span className="bg-ink/30 size-3 rounded-full" />
        </div>
      </section>

      <div className="mt-20 sm:mt-[150px]">
        <BenefitsStrip />
      </div>
    </StorefrontLayout>
  );
}
