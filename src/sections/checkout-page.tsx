"use client";

import Link from "next/link";
import { useState } from "react";

import { Breadcrumbs } from "@/components/breadcrumbs";
import { StorefrontLayout } from "@/components/storefront-layout";
import { Button } from "@/components/ui/button";
import { getCartLines, getCartSubtotal } from "@/lib/cart";
import { useStorefront } from "@/store/storefront-store";
import { CheckoutBillingFields } from "@/sections/checkout-billing-fields";
import { CheckoutOrderSummary } from "@/sections/checkout-order-summary";

export function CheckoutPage() {
  const cart = useStorefront((state) => state.cart);
  const [saved, setSaved] = useState(true);
  const [complete, setComplete] = useState(false);
  const lines = getCartLines(cart);
  const subtotal = getCartSubtotal(lines);

  return (
    <StorefrontLayout>
      <Breadcrumbs
        items={[
          { label: "Account", href: "/account" },
          { label: "My Account", href: "/account" },
          { label: "Product", href: "/explore" },
          { label: "View Cart", href: "/cart" },
          { label: "CheckOut" },
        ]}
      />
      <h1 className="font-display mb-8 text-3xl font-medium sm:mb-12">
        Billing Details
      </h1>
      {complete ? (
        <div className="border-border mx-auto max-w-xl rounded-md border px-6 py-14 text-center">
          <p className="font-display text-2xl font-semibold">
            Order preview complete
          </p>
          <p className="text-subtle-ink mt-3 text-sm">
            This interface is a visual prototype. No order was sent.
          </p>
          <Button asChild className="mt-6">
            <Link href="/">Return to Home</Link>
          </Button>
        </div>
      ) : lines.length === 0 ? (
        <div className="border-border mx-auto max-w-xl rounded-md border px-6 py-14 text-center">
          <p className="font-display text-2xl font-semibold">
            Your cart is empty
          </p>
          <p className="text-subtle-ink mt-3 text-sm">
            Add a product before continuing to checkout.
          </p>
          <Button asChild className="mt-6">
            <Link href="/explore">Explore products</Link>
          </Button>
        </div>
      ) : (
        <form
          onSubmit={(event) => {
            event.preventDefault();
            setComplete(true);
          }}
          className="grid gap-10 lg:grid-cols-[425px_minmax(0,1fr)] lg:gap-24"
        >
          <CheckoutBillingFields saved={saved} onSavedChange={setSaved} />
          <CheckoutOrderSummary lines={lines} subtotal={subtotal} />
        </form>
      )}
    </StorefrontLayout>
  );
}
