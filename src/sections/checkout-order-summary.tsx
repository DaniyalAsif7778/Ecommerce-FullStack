"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { formatCurrency } from "@/lib/utils";
import type { CartProductLine } from "@/types/storefront";

export function CheckoutOrderSummary({
  lines,
  subtotal,
}: {
  lines: CartProductLine[];
  subtotal: number;
}) {
  const [payment, setPayment] = useState("cash");
  const [couponMessage, setCouponMessage] = useState("");

  return (
    <div className="flex flex-col gap-6 lg:max-w-[470px] lg:pt-4">
      <div className="flex flex-col gap-5">
        {lines.map(({ product, quantity }) => (
          <div
            key={product.id}
            className="flex items-center justify-between gap-4 text-sm"
          >
            <div className="flex min-w-0 items-center gap-4">
              <div className="relative size-12 shrink-0">
                <Image
                  src={product.images[0].src}
                  alt={product.images[0].alt}
                  fill
                  sizes="48px"
                  className="object-contain"
                />
              </div>
              <Link
                href={`/product/${product.id}`}
                className="line-clamp-1 hover:underline"
              >
                {product.name}
              </Link>
              {quantity > 1 && (
                <span className="text-subtle-ink text-xs">×{quantity}</span>
              )}
            </div>
            <span className="shrink-0">
              {formatCurrency(product.price * quantity)}
            </span>
          </div>
        ))}
      </div>
      <dl className="divide-border divide-y text-sm">
        <div className="flex justify-between py-3">
          <dt>Subtotal:</dt>
          <dd>{formatCurrency(subtotal)}</dd>
        </div>
        <div className="flex justify-between py-3">
          <dt>Shipping:</dt>
          <dd>Free</dd>
        </div>
        <div className="flex justify-between py-3">
          <dt>Total:</dt>
          <dd>{formatCurrency(subtotal)}</dd>
        </div>
      </dl>
      <fieldset className="space-y-4">
        <legend className="sr-only">Payment method</legend>
        <PaymentOption
          label="Bank"
          value="bank"
          selected={payment}
          onSelect={setPayment}
        />
        {payment === "bank" && (
          <div className="text-subtle-ink ml-8 flex flex-wrap gap-2 text-xs">
            <span>Bkash</span>
            <span>•</span>
            <span>VISA</span>
            <span>•</span>
            <span>Mastercard</span>
            <span>•</span>
            <span>Nagad</span>
          </div>
        )}
        <PaymentOption
          label="Cash on delivery"
          value="cash"
          selected={payment}
          onSelect={setPayment}
        />
      </fieldset>
      <div className="flex flex-col gap-3 sm:flex-row">
        <Input
          placeholder="Coupon Code"
          aria-label="Coupon code"
          className="border-ink h-14"
        />
        <Button
          type="button"
          onClick={() =>
            setCouponMessage("Coupon preview only; no discount was applied.")
          }
          className="h-14 shrink-0 px-8"
        >
          Apply Coupon
        </Button>
      </div>
      {couponMessage && (
        <p className="text-subtle-ink text-sm" role="status">
          {couponMessage}
        </p>
      )}
      <Button type="submit" className="h-12 w-fit px-10">
        Place Order
      </Button>
    </div>
  );
}

function PaymentOption({
  label,
  value,
  selected,
  onSelect,
}: {
  label: string;
  value: string;
  selected: string;
  onSelect: (value: string) => void;
}) {
  return (
    <label className="flex cursor-pointer items-center gap-3 text-sm">
      <input
        type="radio"
        name="payment"
        value={value}
        checked={selected === value}
        onChange={() => onSelect(value)}
        className="accent-ink size-4"
      />
      {label}
    </label>
  );
}
