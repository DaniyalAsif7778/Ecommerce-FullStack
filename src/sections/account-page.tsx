"use client";

import { useState } from "react";

import { Breadcrumbs } from "@/components/breadcrumbs";
import Link from "next/link";
import { StorefrontLayout } from "@/components/storefront-layout";
import { Button } from "@/components/ui/button";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";

export function AccountPage() {
  const [saved, setSaved] = useState(false);

  return (
    <StorefrontLayout>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Breadcrumbs
          items={[{ label: "Home", href: "/" }, { label: "My Account" }]}
        />
        <p className="mb-8 text-sm sm:mb-12">
          Welcome! <span className="text-brand">Md Rimel</span>
        </p>
      </div>
      <div className="grid gap-8 lg:grid-cols-[170px_minmax(0,1fr)] lg:gap-8">
        <aside className="space-y-6 text-sm">
          <div>
            <h2 className="font-medium">Manage My Account</h2>
            <nav
              aria-label="Manage my account"
              className="text-subtle-ink mt-3 grid grid-cols-2 gap-2 lg:grid-cols-1"
            >
              <a
                href="#profile"
                className="text-brand focus-visible:outline-ring rounded-sm py-1 underline-offset-4 hover:underline focus-visible:outline-2"
              >
                My Profile
              </a>
              <a
                href="#address"
                className="focus-visible:outline-ring rounded-sm py-1 underline-offset-4 hover:underline focus-visible:outline-2"
              >
                Address Book
              </a>
              <a
                href="#payment"
                className="focus-visible:outline-ring rounded-sm py-1 underline-offset-4 hover:underline focus-visible:outline-2"
              >
                My Payment Options
              </a>
            </nav>
          </div>
          <div>
            <h2 className="font-medium">My Orders</h2>
            <nav
              aria-label="My orders"
              className="text-subtle-ink mt-3 grid grid-cols-2 gap-2 lg:grid-cols-1"
            >
              <a
                href="#returns"
                className="focus-visible:outline-ring rounded-sm py-1 underline-offset-4 hover:underline focus-visible:outline-2"
              >
                My Returns
              </a>
              <a
                href="#cancellations"
                className="focus-visible:outline-ring rounded-sm py-1 underline-offset-4 hover:underline focus-visible:outline-2"
              >
                My Cancellations
              </a>
            </nav>
          </div>
          <Link
            href="/wishlist"
            className="focus-visible:outline-ring block rounded-sm py-1 font-medium focus-visible:outline-2"
          >
            My WishList
          </Link>
        </aside>

        <form
          id="profile"
          onSubmit={(event) => {
            event.preventDefault();
            setSaved(true);
          }}
          className="scroll-mt-6 rounded-md p-0 sm:p-8 lg:px-14 lg:py-8 lg:shadow-[0_1px_13px_rgb(0_0_0/5%)]"
        >
          <h1 className="font-display text-brand text-xl font-medium">
            Edit Your Profile
          </h1>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 sm:gap-6">
            <FormField label="First Name">
              <Input defaultValue="Md" className="bg-secondary h-11 border-0" />
            </FormField>
            <FormField label="Last Name">
              <Input
                defaultValue="Rimel"
                className="bg-secondary h-11 border-0"
              />
            </FormField>
            <FormField label="Email">
              <Input
                type="email"
                defaultValue="rimel111@gmail.com"
                className="bg-secondary h-11 border-0"
              />
            </FormField>
            <div id="address" className="scroll-mt-6">
              <FormField label="Address">
                <Input
                  defaultValue="Kingston, 5236, United State"
                  className="bg-secondary h-11 border-0"
                />
              </FormField>
            </div>
          </div>
          <div className="mt-5">
            <p className="text-sm">Password Changes</p>
            <div className="mt-3 flex flex-col gap-3">
              <Input
                type="password"
                placeholder="Current Password"
                className="bg-secondary h-11 border-0"
              />
              <Input
                type="password"
                placeholder="New Password"
                className="bg-secondary h-11 border-0"
              />
              <Input
                type="password"
                placeholder="Confirm New Password"
                className="bg-secondary h-11 border-0"
              />
            </div>
          </div>
          <div className="mt-5 flex items-center justify-end gap-4">
            {saved && (
              <span role="status" className="text-subtle-ink mr-auto text-sm">
                Changes saved in this preview
              </span>
            )}
            <Button
              variant="ghost"
              type="reset"
              onClick={() => setSaved(false)}
            >
              Cancel
            </Button>
            <Button type="submit" className="h-12 px-8">
              Save Changes
            </Button>
          </div>
        </form>
        <section
          id="payment"
          className="border-border scroll-mt-6 rounded-md border p-5 lg:col-start-2"
        >
          <h2 className="font-display font-medium">My Payment Options</h2>
          <p className="text-subtle-ink mt-2 text-sm">
            Payment methods are shown as a preview during checkout.
          </p>
        </section>
        <section
          id="returns"
          className="border-border scroll-mt-6 rounded-md border p-5 lg:col-start-2"
        >
          <h2 className="font-display font-medium">My Returns</h2>
          <p className="text-subtle-ink mt-2 text-sm">
            There are no return records in this demo account.
          </p>
        </section>
        <section
          id="cancellations"
          className="border-border scroll-mt-6 rounded-md border p-5 lg:col-start-2"
        >
          <h2 className="font-display font-medium">My Cancellations</h2>
          <p className="text-subtle-ink mt-2 text-sm">
            There are no cancellation records in this demo account.
          </p>
        </section>
      </div>
    </StorefrontLayout>
  );
}
