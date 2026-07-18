"use client";

import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox";
import { cva, type VariantProps } from "class-variance-authority";
import { Check } from "lucide-react";

import { cn } from "@/registry/namu/lib/utils";

/**
 * Checkbox — the hairline box is an inset shadow, not a border, so the
 * checked morph animates a single pair of properties (bg + shadow color).
 * `shape="circle"` is the Toss 약관동의 agreement-row look.
 * The ::after pad extends the 20px control to a 44px touch target.
 */
const checkboxVariants = cva(
  "peer relative flex size-5 shrink-0 items-center justify-center bg-transparent shadow-[inset_0_0_0_2px_var(--border)] outline-none transition-[background-color,box-shadow] duration-200 ease-out-tds after:absolute after:-inset-3 focus-visible:ring-3 focus-visible:ring-ring/30 disabled:cursor-not-allowed disabled:opacity-40 data-checked:bg-primary data-checked:text-primary-foreground data-checked:shadow-[inset_0_0_0_2px_var(--primary)]",
  {
    variants: {
      shape: {
        square: "rounded-[6px]",
        circle: "rounded-full",
      },
    },
    defaultVariants: {
      shape: "square",
    },
  },
);

function Checkbox({
  className,
  shape = "square",
  ...props
}: CheckboxPrimitive.Root.Props & VariantProps<typeof checkboxVariants>) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={cn(checkboxVariants({ shape, className }))}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        className="flex text-current"
      >
        <Check aria-hidden className="size-3.5 stroke-[3]" />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  );
}

export { Checkbox, checkboxVariants };
