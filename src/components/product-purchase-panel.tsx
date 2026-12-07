"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Minus, Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ProductPrice } from "@/components/ui/product-price";
import { ProductRating } from "@/components/ui/product-rating";
import { Separator } from "@/components/ui/separator";
import { figmaAssets } from "@/lib/figma-assets";
import { useStorefront } from "@/store/storefront-store";
import type { Product } from "@/types/product";

export function ProductPurchasePanel({ product }: { product: Product }) {
  const router = useRouter();
  const [quantity, setQuantity] = useState(2);
  const [selectedSize, setSelectedSize] = useState("M");
  const [selectedColor, setSelectedColor] = useState("Blue");
  const addToCart = useStorefront((state) => state.addToCart);
  const toggleWishlist = useStorefront((state) => state.toggleWishlist);
  const saved = useStorefront((state) => state.wishlist.includes(product.id));

  return (
    <div className="flex flex-col">
      <h1 className="font-display text-2xl font-semibold tracking-[0.02em] sm:text-3xl">
        {product.name}
      </h1>
      <div className="mt-3 flex flex-wrap items-center gap-3 text-sm">
        <ProductRating rating={product.rating} />
        <span className="text-subtle-ink">
          ({product.reviewCount ?? 150} Reviews)
        </span>
        <span aria-hidden="true" className="text-border">
          |
        </span>
        <span className="text-ink">In Stock</span>
      </div>
      <ProductPrice
        amount={product.price}
        className="font-display mt-4 text-2xl"
      />
      <p className="mt-4 max-w-[520px] text-sm leading-6">
        PlayStation 5 controller with high quality vibration and channel
        adhesive for easy bubble free install &amp; mess free removal.
      </p>
      <Separator className="my-5" />
      <div className="flex items-center gap-3">
        <span className="text-base">Colours:</span>
        <button
          type="button"
          aria-label="Select blue"
          aria-pressed={selectedColor === "Blue"}
          onClick={() => setSelectedColor("Blue")}
          className={`border-ink bg-secondary size-5 rounded-full border-2 ${selectedColor === "Blue" ? "ring-background ring-2 ring-offset-1" : ""}`}
        />
        <button
          type="button"
          aria-label="Select red"
          aria-pressed={selectedColor === "Red"}
          onClick={() => setSelectedColor("Red")}
          className={`bg-brand size-5 rounded-full ${selectedColor === "Red" ? "ring-ink ring-2 ring-offset-1" : ""}`}
        />
      </div>
      <div className="mt-4 flex items-center gap-3">
        <span className="text-base">Size:</span>
        {["XS", "S", "M", "L", "XL"].map((size) => (
          <button
            key={size}
            type="button"
            aria-pressed={selectedSize === size}
            onClick={() => setSelectedSize(size)}
            className={`grid h-8 min-w-8 place-items-center rounded-md border px-2 text-xs ${selectedSize === size ? "border-brand bg-brand text-primary-foreground" : "border-border hover:border-brand"}`}
          >
            {size}
          </button>
        ))}
      </div>
      <div className="mt-5 flex flex-wrap items-stretch gap-3">
        <div className="border-border flex h-11 items-stretch overflow-hidden rounded-md border">
          <Button
            variant="ghost"
            size="icon"
            aria-label="Decrease quantity"
            onClick={() => setQuantity((value) => Math.max(1, value - 1))}
            className="border-border h-11 w-10 rounded-none border-r"
          >
            <Minus className="size-4" />
          </Button>
          <span className="grid min-w-10 place-items-center text-sm">
            {quantity}
          </span>
          <Button
            variant="ghost"
            size="icon"
            aria-label="Increase quantity"
            onClick={() => setQuantity((value) => value + 1)}
            className="bg-brand hover:bg-brand/90 text-primary-foreground hover:text-primary-foreground h-11 w-10 rounded-none"
          >
            <Plus className="size-4" />
          </Button>
        </div>
        <Button
          type="button"
          onClick={() => {
            addToCart(product.id, quantity);
            router.push("/checkout");
          }}
          className="h-11 flex-1 px-7 sm:flex-none"
        >
          Buy Now
        </Button>
        <Button
          variant="outline"
          size="icon"
          aria-label={saved ? "Remove from wishlist" : "Add to wishlist"}
          onClick={() => toggleWishlist(product.id)}
          className="h-11 w-11"
        >
          <Image
            src={saved ? figmaAssets.pdpFillHeart : figmaAssets.pdpWishlistOff}
            alt=""
            width={23}
            height={23}
          />
        </Button>
      </div>
      <div className="divide-border border-border mt-6 divide-y rounded-md border">
        <DeliveryDetail
          image={figmaAssets.pdpIconDelivery}
          title="Free Delivery"
          description="Enter your postal code for Delivery Availability"
        />
        <DeliveryDetail
          image={figmaAssets.pdpIconReturn}
          title="Return Delivery"
          description="Free 30 Days Delivery Returns. Details"
        />
      </div>
    </div>
  );
}

function DeliveryDetail({
  image,
  title,
  description,
}: {
  image: string;
  title: string;
  description: string;
}) {
  return (
    <div className="flex items-center gap-4 px-4 py-4 sm:px-5">
      <Image src={image} alt="" width={40} height={40} />
      <div>
        <h2 className="text-sm font-medium">{title}</h2>
        <p className="mt-1 text-xs">{description}</p>
      </div>
    </div>
  );
}
