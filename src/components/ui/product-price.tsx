import { cn, formatCurrency } from "@/lib/utils";

export function ProductPrice({
  amount,
  compareAt,
  className,
}: {
  amount: number;
  compareAt?: number;
  className?: string;
}) {
  return (
    <div
      className={cn("flex items-center gap-3 text-sm font-medium", className)}
    >
      <span className="text-brand">{formatCurrency(amount)}</span>
      {compareAt !== undefined && (
        <span className="text-subtle-ink line-through">
          {formatCurrency(compareAt)}
        </span>
      )}
    </div>
  );
}
