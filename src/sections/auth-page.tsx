"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight } from "lucide-react";

import { StorefrontLayout } from "@/components/storefront-layout";
import { Button } from "@/components/ui/button";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { figmaAssets } from "@/lib/figma-assets";

type AuthPageProps = { mode: "login" | "signup" };

export function AuthPage({ mode }: AuthPageProps) {
  const isSignup = mode === "signup";
  const [preview, setPreview] = useState(false);

  return (
    <StorefrontLayout mainClassName="!max-w-none !px-0 !py-0">
      <div className="mx-auto grid min-h-[560px] w-full max-w-[1440px] items-center gap-10 px-4 min-[1440px]:min-h-[898px] min-[1440px]:grid-cols-[805px_370px] min-[1440px]:justify-start min-[1440px]:gap-[130px] min-[1440px]:px-0 sm:px-6 md:grid-cols-[1fr_0.8fr] md:gap-14 lg:gap-20">
        <div className="relative hidden min-h-[520px] overflow-hidden min-[1440px]:h-[782px] min-[1440px]:min-h-[782px] md:block">
          <Image
            src={figmaAssets.signupShopping}
            alt="Shopping illustration with bags and a phone"
            fill
            priority
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>

        <section className="mx-auto w-full max-w-[370px] py-6 min-[1440px]:-translate-y-10 md:mx-0 md:justify-self-center">
          <h1 className="font-display text-3xl font-medium tracking-wide sm:text-4xl">
            {isSignup ? "Create an account" : "Log in to Exclusive"}
          </h1>
          <p className="mt-3 text-sm">
            {isSignup ? "Enter your details below" : "Enter your details below"}
          </p>
          <form
            className="mt-8 space-y-5"
            onSubmit={(event) => {
              event.preventDefault();
              setPreview(true);
            }}
          >
            {isSignup && (
              <FormField label="Name" labelClassName="sr-only">
                <Input
                  required
                  autoComplete="name"
                  placeholder="Name"
                  className="border-border h-12 rounded-none border-0 border-b px-0 shadow-none focus-visible:ring-0"
                />
              </FormField>
            )}
            <FormField label="Email or Phone Number" labelClassName="sr-only">
              <Input
                required
                type="email"
                autoComplete="email"
                placeholder="Email or Phone Number"
                className="border-border h-12 rounded-none border-0 border-b px-0 shadow-none focus-visible:ring-0"
              />
            </FormField>
            <FormField label="Password" labelClassName="sr-only">
              <Input
                required
                type="password"
                autoComplete={isSignup ? "new-password" : "current-password"}
                placeholder="Password"
                className="border-border h-12 rounded-none border-0 border-b px-0 shadow-none focus-visible:ring-0"
              />
            </FormField>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Button type="submit" className="h-12 flex-1 rounded-md">
                {isSignup ? "Create Account" : "Log In"}
              </Button>
              {!isSignup && (
                <Link
                  href="/signup"
                  className="text-brand text-sm hover:underline"
                >
                  Create account
                </Link>
              )}
            </div>
          </form>
          {isSignup && (
            <Button
              variant="outline"
              className="mt-4 h-12 w-full rounded-md"
              onClick={() => setPreview(true)}
            >
              <span className="border-border grid size-5 place-items-center rounded-full border text-xs font-semibold">
                G
              </span>
              Sign up with Google
            </Button>
          )}
          {preview && (
            <p className="text-subtle-ink mt-4 text-sm" role="status">
              This is a UI preview. Account access is not connected.
            </p>
          )}
          <p className="text-subtle-ink mt-7 text-center text-sm">
            {isSignup ? "Already have account?" : "Forgot Password?"}{" "}
            {isSignup ? (
              <Link
                href="/login"
                className="text-ink underline underline-offset-4"
              >
                Log in
              </Link>
            ) : (
              <button
                type="button"
                onClick={() => setPreview(true)}
                className="text-brand"
              >
                Reset password
              </button>
            )}
          </p>
          <Link
            href="/"
            className="text-subtle-ink hover:text-ink mt-8 flex items-center justify-center gap-2 text-sm"
          >
            Continue shopping <ArrowRight className="size-4" />
          </Link>
        </section>
      </div>
    </StorefrontLayout>
  );
}
