"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

import { Breadcrumbs } from "@/components/breadcrumbs";
import { ProductCard } from "@/components/product-card";
import { StorefrontLayout } from "@/components/storefront-layout";
import { Button } from "@/components/ui/button";
import { products } from "@/data/products";
import { useStorefront } from "@/store/storefront-store";

export function WishlistPage() {
  const router = useRouter();
  const wishlist = useStorefront((state) => state.wishlist);
  const moveWishlistToCart = useStorefront((state) => state.moveWishlistToCart);
  const savedProducts = products.filter((product) =>
    wishlist.includes(product.id),
  );

  return (
    <StorefrontLayout>
      <Breadcrumbs
        items={[{ label: "Home", href: "/" }, { label: "Wishlist" }]}
      />
      <div className="mb-7 flex items-center justify-between gap-4">
        <h1 className="font-display text-xl font-medium sm:text-2xl">
          Wishlist ({savedProducts.length})
        </h1>
        <Button
          type="button"
          variant="outline"
          disabled={savedProducts.length === 0}
          onClick={() => {
            moveWishlistToCart();
            router.push("/cart");
          }}
        >
          Move All To Bag
        </Button>
      </div>
      {savedProducts.length ? (
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-4 lg:gap-7">
          {savedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="border-border rounded-md border px-6 py-16 text-center">
          <p className="font-display text-lg font-medium">
            Your wishlist is empty
          </p>
          <p className="text-subtle-ink mt-2 text-sm">
            Save the items you love and find them here.
          </p>
          <Button asChild className="mt-6">
            <Link href="/explore">Explore products</Link>
          </Button>
        </div>
      )}
    </StorefrontLayout>
  );
}
