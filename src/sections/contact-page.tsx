"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import { Mail, Phone } from "lucide-react";

import { Breadcrumbs } from "@/components/breadcrumbs";
import { StorefrontLayout } from "@/components/storefront-layout";
import { Button } from "@/components/ui/button";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";

export function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <StorefrontLayout>
      <Breadcrumbs
        items={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />
      <div className="grid gap-8 lg:grid-cols-[340px_minmax(0,1fr)] lg:gap-7">
        <aside className="space-y-8 rounded-md p-5 shadow-[0_1px_13px_rgb(0_0_0/5%)] sm:p-8">
          <ContactMethod
            icon={<Phone />}
            title="Call To Us"
            lines={[
              "We are available 24/7, 7 days a week.",
              "Phone: +8801611112222",
            ]}
          />
          <Separator />
          <ContactMethod
            icon={<Mail />}
            title="Write To Us"
            lines={[
              "Fill out our form and we will contact you within 24 hours.",
              "Emails: customer@exclusive.com",
              "Emails: support@exclusive.com",
            ]}
          />
        </aside>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            setSent(true);
          }}
          className="space-y-6 rounded-md p-5 shadow-[0_1px_13px_rgb(0_0_0/5%)] sm:p-8"
        >
          <div className="grid gap-4 sm:grid-cols-3">
            <FormField label="Your Name" required>
              <Input
                required
                autoComplete="name"
                placeholder="Enter name"
                className="bg-secondary h-12 border-0"
              />
            </FormField>
            <FormField label="Your Email" required>
              <Input
                required
                type="email"
                autoComplete="email"
                placeholder="Enter email"
                className="bg-secondary h-12 border-0"
              />
            </FormField>
            <FormField label="Your Phone" required>
              <Input
                required
                type="tel"
                autoComplete="tel"
                placeholder="Enter phone"
                className="bg-secondary h-12 border-0"
              />
            </FormField>
          </div>
          <Textarea
            required
            aria-label="Your message"
            placeholder="Your Message"
            className="bg-secondary min-h-56 resize-y border-0 p-4"
          />
          <div className="flex flex-wrap items-center justify-end gap-4">
            {sent && (
              <p className="text-subtle-ink mr-auto text-sm" role="status">
                Message preview saved locally. Nothing was sent.
              </p>
            )}
            <Button type="submit" className="h-12 px-8">
              Send Message
            </Button>
          </div>
        </form>
      </div>
    </StorefrontLayout>
  );
}

function ContactMethod({
  icon,
  title,
  lines,
}: {
  icon: ReactNode;
  title: string;
  lines: string[];
}) {
  return (
    <section>
      <div className="flex items-center gap-4">
        <span className="bg-brand text-primary-foreground grid size-10 place-items-center rounded-full [&_svg]:size-5">
          {icon}
        </span>
        <h2 className="font-medium">{title}</h2>
      </div>
      <div className="mt-4 space-y-2 text-sm leading-6">
        {lines.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>
    </section>
  );
}
