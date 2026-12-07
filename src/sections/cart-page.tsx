"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import { Breadcrumbs } from "@/components/breadcrumbs";
import { StorefrontLayout } from "@/components/storefront-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { getCartLines, getCartSubtotal } from "@/lib/cart";
import { formatCurrency } from "@/lib/utils";
import { useStorefront } from "@/store/storefront-store";

export function CartPage() {
  const [cartStatus, setCartStatus] = useState("");
  const [couponStatus, setCouponStatus] = useState("");
  const cart = useStorefront((state) => state.cart);
  const setQuantity = useStorefront((state) => state.setQuantity);
  const removeFromCart = useStorefront((state) => state.removeFromCart);
  const lines = getCartLines(cart);
  const subtotal = getCartSubtotal(lines);

  return (
    <StorefrontLayout>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Cart" }]} />
      <div className="space-y-4">
        <div className="border-border hidden grid-cols-[2fr_1fr_1fr_1fr] rounded-md border px-6 py-5 text-sm shadow-sm sm:grid">
          <span>Product</span>
          <span>Price</span>
          <span>Quantity</span>
          <span>Subtotal</span>
        </div>
        {lines.map(({ product, quantity }) => (
          <article
            key={product.id}
            className="border-border grid gap-4 rounded-md border p-4 shadow-sm sm:grid-cols-[2fr_1fr_1fr_1fr] sm:items-center sm:border-0 sm:px-6 sm:py-5"
          >
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => removeFromCart(product.id)}
                aria-label={`Remove ${product.name}`}
                className="bg-secondary relative size-16 shrink-0 rounded-md sm:size-20"
              >
                <Image
                  src={product.images[0].src}
                  alt={product.images[0].alt}
                  fill
                  sizes="80px"
                  className="object-contain p-2"
                />
                <span className="bg-brand text-primary-foreground absolute -top-2 -left-2 grid size-5 place-items-center rounded-full text-[10px]">
                  ×
                </span>
              </button>
              <Link
                href={`/product/${product.id}`}
                className="line-clamp-2 text-sm font-medium hover:underline"
              >
                {product.name}
              </Link>
            </div>
            <div className="flex items-center justify-between text-sm sm:block">
              Price <span>{formatCurrency(product.price)}</span>
            </div>
            <div className="flex items-center justify-between text-sm sm:block">
              Quantity
              <Input
                type="number"
                min={1}
                value={quantity}
                onChange={(event) =>
                  setQuantity(
                    product.id,
                    Math.max(1, Number(event.target.value) || 1),
                  )
                }
                aria-label={`${product.name} quantity`}
                className="h-10 w-20"
              />
            </div>
            <div className="flex items-center justify-between text-sm sm:block">
              Subtotal <span>{formatCurrency(product.price * quantity)}</span>
            </div>
          </article>
        ))}
      </div>
      {lines.length === 0 && (
        <div className="border-border rounded-md border px-6 py-16 text-center">
          <p className="font-display text-lg font-medium">Your cart is empty</p>
          <Button asChild className="mt-6">
            <Link href="/explore">Continue shopping</Link>
          </Button>
        </div>
      )}
      <div className="mt-6 flex flex-wrap justify-between gap-3">
        <Button variant="outline" asChild>
          <Link href="/explore">Return To Shop</Link>
        </Button>
        <Button
          variant="outline"
          onClick={() => setCartStatus("Cart is up to date.")}
          disabled={lines.length === 0}
        >
          Update Cart
        </Button>
      </div>
      {cartStatus && (
        <p role="status" className="text-subtle-ink mt-2 text-right text-sm">
          {cartStatus}
        </p>
      )}
      <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_470px] lg:items-start">
        <form
          className="flex flex-col gap-3 sm:flex-row"
          onSubmit={(event) => {
            event.preventDefault();
            setCouponStatus(
              "Coupon preview is local; no discount was applied.",
            );
          }}
        >
          <Input
            aria-label="Coupon code"
            placeholder="Coupon Code"
            className="border-ink h-14 w-full sm:max-w-[300px]"
          />
          <Button type="submit" className="h-14 px-10">
            Apply Coupon
          </Button>
          {couponStatus && (
            <p role="status" className="text-subtle-ink text-sm sm:self-center">
              {couponStatus}
            </p>
          )}
        </form>
        <section className="border-ink rounded-md border p-6 sm:p-8">
          <h2 className="font-display text-xl font-medium">Cart Total</h2>
          <dl className="divide-border mt-5 divide-y text-sm">
            <div className="flex justify-between py-4">
              <dt>Subtotal:</dt>
              <dd>{formatCurrency(subtotal)}</dd>
            </div>
            <div className="flex justify-between py-4">
              <dt>Shipping:</dt>
              <dd>Free</dd>
            </div>
            <div className="flex justify-between py-4 font-medium">
              <dt>Total:</dt>
              <dd>{formatCurrency(subtotal)}</dd>
            </div>
          </dl>
          {lines.length > 0 ? (
            <Button asChild className="mt-3 h-12 w-full">
              <Link href="/checkout">Proceed to checkout</Link>
            </Button>
          ) : (
            <Button type="button" className="mt-3 h-12 w-full" disabled>
              Cart is empty
            </Button>
          )}
        </section>
      </div>
    </StorefrontLayout>
  );
}
