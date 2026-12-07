"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { Menu, Search, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DesktopNavigation,
  MobileNavigation,
} from "@/components/storefront-navigation";
import { figmaAssets } from "@/lib/figma-assets";
import { useStorefront } from "@/store/storefront-store";

export function StorefrontHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const cartCount = useStorefront((state) => state.cartCount);
  const wishlistCount = useStorefront((state) => state.wishlist.length);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const closePanels = () => {
    setMenuOpen(false);
    setMobileSearchOpen(false);
  };

  return (
    <header className="bg-background w-full">
      <div className="bg-ink text-surface-inverse">
        <div className="max-w-storefront mx-auto flex min-h-9 items-center justify-center gap-2 px-4 text-center text-[10px] sm:min-h-12 sm:px-6 sm:text-xs lg:px-6 xl:px-0">
          <p className="leading-5 sm:leading-6">
            Summer Sale For All Swim Suits And Free Express Delivery — OFF 50%!
          </p>
          <Link
            href="/explore"
            onClick={closePanels}
            className="shrink-0 font-semibold underline underline-offset-2"
          >
            ShopNow
          </Link>
          <span className="absolute right-4 hidden items-center gap-1 text-xs sm:flex lg:right-[max(24px,calc((100vw-1170px)/2))]">
            English
            <Image src={figmaAssets.headerDrop} alt="" width={18} height={18} />
          </span>
        </div>
      </div>

      <div className="border-border relative border-b">
        <div className="max-w-storefront mx-auto flex min-h-[72px] items-center justify-between gap-5 px-4 sm:px-6 lg:min-h-[94px] lg:px-6 xl:px-0">
          <Link
            href="/"
            onClick={closePanels}
            aria-label="Exclusive home"
            className="font-display text-2xl font-bold tracking-[0.03em]"
          >
            Exclusive
          </Link>

          <DesktopNavigation pathname={pathname} />

          <div className="flex items-center gap-2 sm:gap-4">
            <form
              onSubmit={(event) => {
                event.preventDefault();
                const query = searchQuery.trim();
                router.push(
                  query
                    ? `/explore?q=${encodeURIComponent(query)}`
                    : "/explore",
                );
                closePanels();
              }}
              className={`bg-secondary items-center gap-2 rounded-md px-3 py-1.5 ${mobileSearchOpen ? "bg-background sm:bg-secondary absolute inset-x-4 top-full z-20 mt-2 flex shadow-md sm:static sm:mt-0 sm:shadow-none" : "hidden sm:flex"}`}
            >
              <Input
                name="q"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                autoFocus={mobileSearchOpen}
                aria-label="Search products"
                placeholder="What are you looking for?"
                className="h-7 border-0 bg-transparent px-0 text-xs shadow-none focus-visible:ring-0"
              />
              <Button
                size="icon"
                variant="ghost"
                type="submit"
                aria-label="Search"
                className="size-7"
              >
                <Image
                  src={figmaAssets.headerSearch}
                  alt=""
                  width={20}
                  height={20}
                />
              </Button>
            </form>

            <Button
              variant="ghost"
              size="icon"
              type="button"
              aria-label={mobileSearchOpen ? "Close search" : "Open search"}
              aria-expanded={mobileSearchOpen}
              onClick={() => {
                setMobileSearchOpen((open) => !open);
                setMenuOpen(false);
              }}
              className="size-9 sm:hidden"
            >
              {mobileSearchOpen ? (
                <X className="size-5" />
              ) : (
                <Search className="size-5" />
              )}
            </Button>
            <Link
              href="/wishlist"
              onClick={closePanels}
              aria-label="Wishlist"
              className="relative grid size-9 place-items-center"
            >
              <Image
                src={figmaAssets.headerWishlist}
                alt=""
                width={28}
                height={28}
              />
              {wishlistCount > 0 && <CountBubble count={wishlistCount} />}
            </Link>
            <Link
              href="/cart"
              onClick={closePanels}
              aria-label="Shopping cart"
              className="relative grid size-9 place-items-center"
            >
              <Image
                src={figmaAssets.headerCart}
                alt=""
                width={28}
                height={28}
              />
              {cartCount > 0 && <CountBubble count={cartCount} />}
            </Link>
            <Link
              href="/account"
              onClick={closePanels}
              aria-label="My account"
              className="hidden size-9 place-items-center sm:grid"
            >
              <Image
                src={figmaAssets.pdpUserOff}
                alt=""
                width={24}
                height={24}
              />
            </Link>
            <Button
              variant="ghost"
              size="icon"
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              onClick={() => {
                setMenuOpen((open) => !open);
                setMobileSearchOpen(false);
              }}
              className="size-9 lg:hidden"
            >
              {menuOpen ? (
                <X className="size-5" />
              ) : (
                <Menu className="size-5" />
              )}
            </Button>
          </div>
        </div>

        <MobileNavigation open={menuOpen} onNavigate={closePanels} />
      </div>
    </header>
  );
}

function CountBubble({ count }: { count: number }) {
  return (
    <span className="bg-brand text-primary-foreground absolute -top-0.5 -right-0.5 grid size-4 place-items-center rounded-full text-[9px] font-semibold">
      {count}
    </span>
  );
}
