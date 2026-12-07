import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type FormFieldProps = {
  label: string;
  children: ReactNode;
  required?: boolean;
  hint?: string;
  className?: string;
  labelClassName?: string;
};

export function FormField({
  label,
  children,
  required = false,
  hint,
  className,
  labelClassName,
}: FormFieldProps) {
  return (
    <label className={cn("flex flex-col gap-2 text-sm", className)}>
      <span className={labelClassName}>
        {label}
        {required && <span className="text-brand"> *</span>}
      </span>
      {children}
      {hint && <span className="text-subtle-ink text-xs">{hint}</span>}
    </label>
  );
}
