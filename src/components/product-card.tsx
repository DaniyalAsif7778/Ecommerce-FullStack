"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useStorefront } from "@/store/storefront-store";
import type { Product } from "@/types/product";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ProductPrice } from "@/components/ui/product-price";
import { ProductRating } from "@/components/ui/product-rating";
import { figmaAssets } from "@/lib/figma-assets";
import { cn } from "@/lib/utils";

type ProductCardProps = {
  product: Product;
  className?: string;
};

export function ProductCard({ product, className }: ProductCardProps) {
  const addToCart = useStorefront((state) => state.addToCart);
  const toggleWishlist = useStorefront((state) => state.toggleWishlist);
  const isSaved = useStorefront((state) => state.wishlist.includes(product.id));
  const [added, setAdded] = useState(false);
  const image = product.images[0];

  return (
    <article className={cn("group min-w-0", className)}>
      <div className="bg-secondary relative aspect-[270/250] overflow-hidden rounded-md">
        {product.badge && (
          <Badge
            className={cn(
              "absolute top-3 left-3 z-10 rounded-md px-3 py-1 text-xs font-normal",
              product.badge === "NEW" && "bg-success",
            )}
          >
            {product.badge}
          </Badge>
        )}
        <Link
          href={`/product/${product.id}`}
          aria-label={`View ${product.name}`}
          className="absolute inset-0"
        >
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(max-width: 640px) 48vw, (max-width: 1024px) 30vw, 270px"
            className="object-contain p-5 transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </Link>
        <div className="absolute top-3 right-3 z-10 flex flex-col gap-2">
          <Button
            variant="ghost"
            size="icon"
            aria-label={isSaved ? "Remove from wishlist" : "Add to wishlist"}
            onClick={() => toggleWishlist(product.id)}
            className="size-[34px] rounded-full bg-transparent p-0 shadow-none hover:bg-transparent"
          >
            <Image
              src={isSaved ? figmaAssets.pdpFillHeart : figmaAssets.bestHeart}
              alt=""
              width={34}
              height={34}
            />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            aria-label={`View details for ${product.name}`}
            asChild
            className="size-[34px] rounded-full bg-transparent p-0 shadow-none hover:bg-transparent"
          >
            <Link href={`/product/${product.id}`}>
              <span className="relative block size-[34px]">
                {/* Figma supplies the round quick-view button and eye as separate assets. */}
                <Image
                  src={figmaAssets.bestEye}
                  alt=""
                  width={34}
                  height={34}
                  className="absolute inset-0"
                />
                <Image
                  src={figmaAssets.pdpGroup3}
                  alt=""
                  width={21}
                  height={16}
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                />
              </span>
            </Link>
          </Button>
        </div>
        <Button
          type="button"
          onClick={() => {
            addToCart(product.id);
            setAdded(true);
            window.setTimeout(() => setAdded(false), 1400);
          }}
          className="bg-ink text-surface-inverse hover:bg-ink/90 absolute inset-x-0 bottom-0 h-[41px] w-full rounded-none text-xs opacity-100 transition-opacity sm:opacity-0 sm:group-hover:opacity-100 sm:focus-visible:opacity-100"
        >
          {added ? "Added to Cart" : "Add To Cart"}
        </Button>
      </div>

      <div className="mt-4 flex flex-col gap-2">
        <Link
          href={`/product/${product.id}`}
          className="text-ink line-clamp-1 text-base font-medium hover:underline"
        >
          {product.name}
        </Link>
        <ProductPrice
          amount={product.price}
          compareAt={product.compareAtPrice}
          className="text-base"
        />
        <ProductRating
          rating={product.rating}
          count={product.reviewCount ?? 65}
        />
      </div>
    </article>
  );
}
