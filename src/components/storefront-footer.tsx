"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { figmaAssets } from "@/lib/figma-assets";

export function StorefrontFooter() {
  const [subscribed, setSubscribed] = useState(false);

  return (
    <footer className="bg-ink text-surface-inverse mt-16 sm:mt-24">
      <div className="max-w-storefront mx-auto grid gap-10 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-[1.25fr_1fr_0.8fr_0.8fr_1.1fr] lg:gap-8 lg:px-6 lg:py-16 xl:px-0">
        <div className="flex flex-col items-start gap-5">
          <Link
            href="/"
            className="font-display text-2xl font-bold tracking-[0.03em]"
          >
            Exclusive
          </Link>
          <h2 className="text-xl font-medium">Subscribe</h2>
          <p className="text-sm">Get 10% off your first order</p>
          <form
            className="border-surface-inverse flex w-full max-w-[217px] items-center gap-2 rounded-md border px-3 py-2"
            onSubmit={(event) => {
              event.preventDefault();
              setSubscribed(true);
            }}
          >
            <Input
              type="email"
              aria-label="Email address for offers"
              placeholder={
                subscribed ? "Thanks for subscribing" : "Enter your email"
              }
              required
              className="text-surface-inverse placeholder:text-surface-inverse/50 h-7 border-0 bg-transparent px-0 text-sm shadow-none focus-visible:ring-0"
            />
            <Button
              size="icon"
              variant="ghost"
              aria-label="Subscribe"
              className="text-surface-inverse hover:bg-surface-inverse/10 hover:text-surface-inverse size-7"
            >
              <ArrowRight className="size-5" />
            </Button>
          </form>
        </div>

        <FooterColumn title="Support">
          <p>
            111 Bijoy sarani, Dhaka,
            <br />
            DH 1515, Bangladesh.
          </p>
          <a href="mailto:exclusive@gmail.com">exclusive@gmail.com</a>
          <a href="tel:+88015888889999">+88015-88888-9999</a>
        </FooterColumn>

        <FooterColumn title="Account">
          <Link href="/account">My Account</Link>
          <Link href="/login">Login / Register</Link>
          <Link href="/cart">Cart</Link>
          <Link href="/wishlist">Wishlist</Link>
          <Link href="/explore">Shop</Link>
        </FooterColumn>

        <FooterColumn title="Quick Link">
          <Link href="/privacy">Privacy Policy</Link>
          <Link href="/terms">Terms Of Use</Link>
          <Link href="/faq">FAQ</Link>
          <Link href="/contact">Contact</Link>
        </FooterColumn>

        <div className="flex flex-col gap-4">
          <h2 className="text-xl font-medium">Download App</h2>
          <p className="text-surface-inverse/70 text-xs">
            Save $3 with App New User Only
          </p>
          <div className="flex items-center gap-2">
            <Image
              src={figmaAssets.footerQr}
              alt="App download QR code"
              width={80}
              height={80}
            />
            <div className="flex flex-col gap-2">
              <Image
                src={figmaAssets.footerPlaystore}
                alt="Get it on Google Play"
                width={110}
                height={40}
              />
              <Image
                src={figmaAssets.footerAppstore}
                alt="Download on the App Store"
                width={110}
                height={40}
              />
            </div>
          </div>
          <div className="flex items-center gap-4">
            <SocialIcon src={figmaAssets.footerFacebook} label="Facebook" />
            <SocialIcon src={figmaAssets.footerTwitter} label="Twitter" />
            <SocialIcon src={figmaAssets.footerInstagram} label="Instagram" />
            <SocialIcon src={figmaAssets.pdpIconLinkedin} label="LinkedIn" />
          </div>
        </div>
      </div>
      <div className="border-surface-inverse/10 text-surface-inverse/40 border-t py-4 text-center text-xs">
        © Copyright RimeI 2022. All right reserved
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="text-surface-inverse/90 flex flex-col items-start gap-5 text-sm">
      <h2 className="text-surface-inverse text-xl font-medium">{title}</h2>
      <div className="flex flex-col gap-3 leading-6">{children}</div>
    </div>
  );
}

function SocialIcon({ src, label }: { src: string; label: string }) {
  return (
    <span className="opacity-90">
      <Image src={src} alt={label} width={20} height={20} />
    </span>
  );
}
