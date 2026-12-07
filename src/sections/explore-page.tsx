"use client";

import { useMemo, useState } from "react";

import { Breadcrumbs } from "@/components/breadcrumbs";
import { ProductCard } from "@/components/product-card";
import { StorefrontLayout } from "@/components/storefront-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { products } from "@/data/products";
import {
  productCategoryFilters as categories,
  productMatchesCategory,
} from "@/data/categories";

export function ExplorePage({
  initialQuery,
  initialCategory,
}: {
  initialQuery: string;
  initialCategory: string;
}) {
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState(initialCategory || "All Products");
  const visibleProducts = useMemo(() => {
    // Apply text and department filters together, case-insensitively by name.
    const normalized = query.trim().toLowerCase();
    return products.filter((product) => {
      const matchesQuery =
        !normalized || product.name.toLowerCase().includes(normalized);
      const matchesCategory = productMatchesCategory(
        product.category,
        category,
      );
      return matchesQuery && matchesCategory;
    });
  }, [category, query]);

  return (
    <StorefrontLayout>
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Explore Our Products" },
        ]}
      />
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-brand text-sm font-semibold">Our Products</p>
          <h1 className="font-display mt-3 text-3xl font-semibold tracking-[0.04em]">
            Explore Our Products
          </h1>
        </div>
        <Input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search products"
          aria-label="Filter products by name"
          className="bg-secondary w-full sm:max-w-[260px]"
        />
      </div>
      <div
        className="mt-8 flex gap-2 overflow-x-auto pb-2"
        aria-label="Product categories"
      >
        {categories.map((item) => (
          <Button
            key={item}
            variant={category === item ? "default" : "outline"}
            onClick={() => setCategory(item)}
            className="shrink-0"
          >
            {item}
          </Button>
        ))}
      </div>
      <p className="text-subtle-ink mt-4 text-sm">
        Showing {visibleProducts.length} products
      </p>
      {visibleProducts.length ? (
        <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-4 lg:gap-7">
          {visibleProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-subtle-ink py-20 text-center text-sm">
          No products match those filters.
        </div>
      )}
    </StorefrontLayout>
  );
}
