import Link from "next/link";
import { ChevronDown } from "lucide-react";

import { departmentCategories } from "@/data/categories";

export const storefrontLinks = [
  { label: "Home", href: "/" },
  { label: "Contact", href: "/contact" },
  { label: "About", href: "/about" },
  { label: "Sign Up", href: "/signup" },
];

export function DesktopNavigation({ pathname }: { pathname: string }) {
  return (
    <nav
      aria-label="Main navigation"
      className="hidden items-center gap-8 lg:flex xl:gap-12"
    >
      {storefrontLinks.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className={`relative py-2 text-base after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:bg-current after:transition-transform ${pathname === link.href ? "after:scale-x-100" : "after:scale-x-0 hover:after:scale-x-100"}`}
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
}

export function MobileNavigation({
  open,
  onNavigate,
}: {
  open: boolean;
  onNavigate: () => void;
}) {
  if (!open) return null;
  return (
    <nav
      id="mobile-navigation"
      aria-label="Mobile navigation"
      className="border-border bg-background border-t px-4 py-3 shadow-md lg:hidden"
    >
      <div className="max-w-storefront mx-auto flex flex-col">
        {[...storefrontLinks, { label: "My Account", href: "/account" }].map(
          (link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={onNavigate}
              className="border-border focus-visible:outline-ring min-h-12 border-b py-3 text-sm last:border-0 focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              {link.label}
            </Link>
          ),
        )}
        <details className="group border-border border-t">
          <summary className="focus-visible:outline-ring flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 py-3 text-sm font-medium focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 [&::-webkit-details-marker]:hidden">
            Shop by department
            <ChevronDown
              aria-hidden="true"
              className="text-muted-foreground size-4 transition-transform group-open:rotate-180"
            />
          </summary>
          <nav aria-label="Shop by department" className="pb-3">
            <ul className="grid grid-cols-2 gap-x-4 gap-y-1">
              {departmentCategories.map((department) => (
                <li key={department}>
                  <Link
                    href={`/explore?category=${encodeURIComponent(department)}`}
                    onClick={onNavigate}
                    className="text-muted-foreground hover:text-foreground focus-visible:outline-ring block rounded-sm py-2 text-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
                  >
                    {department}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </details>
      </div>
    </nav>
  );
}
