import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export function Timer({ label, value }: { label: string; value: string }) {
  return (
    <div className="text-ink flex min-w-[42px] flex-col items-center">
      <span className="font-display text-xl leading-6 font-bold">{value}</span>
      <span className="text-[10px] leading-4">{label}</span>
    </div>
  );
}

export function RoundArrow({
  label,
  onClick,
  children,
}: {
  label: string;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <Button
      variant="secondary"
      size="icon"
      type="button"
      aria-label={label}
      onClick={onClick}
      className="size-[46px] rounded-full"
    >
      {children}
    </Button>
  );
}

export function SectionDivider() {
  return <Separator className="mt-16 sm:mt-20" />;
}
