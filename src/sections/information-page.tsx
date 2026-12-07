import Link from "next/link";

import { Breadcrumbs } from "@/components/breadcrumbs";
import { StorefrontLayout } from "@/components/storefront-layout";
import { Button } from "@/components/ui/button";
import type { FAQItem, InformationPageData } from "@/types/content";

export function InformationPage({ data }: { data: InformationPageData }) {
  return (
    <StorefrontLayout>
      <Breadcrumbs
        items={[{ label: "Home", href: "/" }, { label: data.title }]}
      />
      <article className="mx-auto max-w-3xl">
        <h1 className="font-display text-3xl font-semibold sm:text-4xl">
          {data.title}
        </h1>
        <p className="text-subtle-ink mt-4 leading-7">{data.introduction}</p>
        <div className="divide-border border-border mt-8 divide-y border-y">
          {data.sections.map((section) => (
            <section key={section.heading} className="py-6">
              <h2 className="font-display text-lg font-medium">
                {section.heading}
              </h2>
              <p className="text-subtle-ink mt-2 text-sm leading-6">
                {section.body}
              </p>
            </section>
          ))}
        </div>
        <Button asChild className="mt-8">
          <Link href="/contact">Contact Us</Link>
        </Button>
      </article>
    </StorefrontLayout>
  );
}

export function FAQPage({ items }: { items: FAQItem[] }) {
  return (
    <StorefrontLayout>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "FAQ" }]} />
      <section className="mx-auto max-w-3xl">
        <h1 className="font-display text-3xl font-semibold sm:text-4xl">
          Frequently Asked Questions
        </h1>
        <div className="divide-border border-border mt-8 divide-y border-y">
          {items.map((item) => (
            <details key={item.question} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium marker:hidden">
                {item.question}
                <span
                  aria-hidden="true"
                  className="text-brand text-xl transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="text-subtle-ink mt-3 max-w-2xl text-sm leading-6">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </section>
    </StorefrontLayout>
  );
}
