import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("flex flex-col gap-4", className)}>
      <div className="text-brand flex items-center gap-4 text-sm font-semibold">
        <span aria-hidden="true" className="bg-brand h-10 w-5 rounded-md" />
        {eyebrow}
      </div>
      <h2 className="font-display text-ink text-2xl font-semibold tracking-[0.04em] sm:text-3xl">
        {title}
      </h2>
    </div>
  );
}
