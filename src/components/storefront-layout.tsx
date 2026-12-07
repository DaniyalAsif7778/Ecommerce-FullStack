import type { ReactNode } from "react";

import { StorefrontFooter } from "@/components/storefront-footer";
import { StorefrontHeader } from "@/components/storefront-header";
import { cn } from "@/lib/utils";

export function StorefrontLayout({
  children,
  mainClassName,
}: {
  children: ReactNode;
  mainClassName?: string;
}) {
  return (
    <>
      <StorefrontHeader />
      <main
        className={cn(
          "max-w-storefront mx-auto w-full flex-1 px-4 py-8 sm:px-6 sm:py-10 lg:px-6 lg:py-12 xl:px-0",
          mainClassName,
        )}
      >
        {children}
      </main>
      <StorefrontFooter />
    </>
  );
}
