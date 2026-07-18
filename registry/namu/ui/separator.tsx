"use client";

import { Separator as SeparatorPrimitive } from "@base-ui/react/separator";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/registry/namu/lib/utils";

/**
 * Separator — two registers of the borderless idiom:
 * `hairline` = the 1px --border line inside one surface;
 * `band` = the 8px --background-wash strip between page sections
 * (horizontal-only by nature, meant to run full-bleed).
 */
const separatorVariants = cva("shrink-0", {
  variants: {
    variant: {
      hairline:
        "bg-border data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:w-px data-[orientation=vertical]:self-stretch",
      band: "h-2 w-full bg-background-wash",
    },
  },
  defaultVariants: {
    variant: "hairline",
  },
});

function Separator({
  className,
  orientation = "horizontal",
  variant = "hairline",
  ...props
}: SeparatorPrimitive.Props & VariantProps<typeof separatorVariants>) {
  return (
    <SeparatorPrimitive
      data-slot="separator"
      orientation={orientation}
      className={cn(separatorVariants({ variant, className }))}
      {...props}
    />
  );
}

export { Separator, separatorVariants };
