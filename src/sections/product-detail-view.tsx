"use client";

import { Breadcrumbs } from "@/components/breadcrumbs";
import { ProductCard } from "@/components/product-card";
import { SectionHeading } from "@/components/section-heading";
import { StorefrontLayout } from "@/components/storefront-layout";
import { products } from "@/data/products";
import { ProductGallery } from "@/components/product-gallery";
import { ProductPurchasePanel } from "@/components/product-purchase-panel";
import type { Product } from "@/types/product";

export function ProductDetailView({ product }: { product: Product }) {
  const related = products.filter((item) => item.id !== product.id).slice(0, 4);

  return (
    <StorefrontLayout>
      <Breadcrumbs
        items={[
          { label: "Account", href: "/account" },
          { label: product.category ?? "Gaming", href: "/explore" },
          { label: product.name },
        ]}
      />
      <section className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
        <ProductGallery product={product} />
        <ProductPurchasePanel product={product} />
      </section>
      <section className="pt-16 sm:pt-24">
        <div className="mb-8 flex items-end justify-between">
          <SectionHeading eyebrow="Related Item" title="You May Also Like" />
        </div>
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-4 lg:gap-7">
          {related.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>
    </StorefrontLayout>
  );
}
