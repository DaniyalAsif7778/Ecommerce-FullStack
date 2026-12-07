"use client";

import { Button } from "@/components/ui/button";
import { StorefrontFooter } from "@/components/storefront-footer";
import { StorefrontHeader } from "@/components/storefront-header";
import { useRouter } from "next/navigation";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const router = useRouter();

  return (
    <>
      <StorefrontHeader />
      <main className="max-w-storefront mx-auto flex w-full flex-1 flex-col px-4 py-8 sm:px-6 sm:py-10 lg:px-6 lg:py-12 xl:px-0">
        <section className="flex min-h-[600px] flex-col items-center justify-center gap-4 text-center">
          <h1 className="font-display text-3xl font-semibold tracking-wide sm:text-4xl">
            Something went wrong
          </h1>
          <p className="text-subtle-ink max-w-md text-sm">
            Please try again. If the issue continues, return to the storefront.
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-3">
            <Button onClick={reset}>Try again</Button>
            <Button variant="outline" onClick={() => router.push("/")}>
              Return to storefront
            </Button>
          </div>
        </section>
      </main>
      <StorefrontFooter />
    </>
  );
}
