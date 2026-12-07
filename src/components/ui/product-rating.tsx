import Image from "next/image";

import { figmaAssets } from "@/lib/figma-assets";
import { cn } from "@/lib/utils";

export function ProductRating({
  rating = 4.5,
  count,
  className,
}: {
  rating?: number;
  count?: number;
  className?: string;
}) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <Image
        src={figmaAssets.best4half}
        alt={`${rating} out of 5 stars`}
        width={100}
        height={20}
      />
      {count !== undefined && (
        <span className="text-subtle-ink text-sm font-semibold">({count})</span>
      )}
    </div>
  );
}
