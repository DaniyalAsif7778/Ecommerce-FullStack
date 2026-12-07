import Link from "next/link";

import { Breadcrumbs } from "@/components/breadcrumbs";
import { StorefrontLayout } from "@/components/storefront-layout";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <StorefrontLayout mainClassName="py-5 sm:py-5 lg:py-5">
      <Breadcrumbs
        items={[{ label: "Home", href: "/" }, { label: "404 Error" }]}
      />
      <section className="flex min-h-[600px] flex-col items-center justify-center gap-6 text-center">
        <h1 className="font-display text-[clamp(3.5rem,8vw,5rem)] leading-none font-medium tracking-[0.03em]">
          404 Not Found
        </h1>
        <p className="max-w-md text-sm">
          Your visited page not found. You may go home page.
        </p>
        <Button asChild className="mt-8 h-14 w-[254px] rounded-sm text-xs">
          <Link href="/">Back to home page</Link>
        </Button>
      </section>
    </StorefrontLayout>
  );
}
