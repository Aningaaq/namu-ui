import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/registry/namu/lib/utils";

/**
 * Badge — Toss recipe: pill, 16%-alpha tinted background, 700-tone text.
 * `weak` is the default look; `fill` is the solid exception.
 */
const badgeVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-1 rounded-full font-semibold whitespace-nowrap select-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-3",
  {
    variants: {
      variant: {
        weak: "",
        fill: "",
      },
      tone: {
        primary: "",
        success: "",
        warning: "",
        danger: "",
        neutral: "",
      },
      size: {
        sm: "h-[18px] px-1.5 text-[11px] leading-none",
        md: "h-[22px] px-2 text-[12px] leading-none",
        lg: "h-[26px] px-2.5 text-t7",
      },
    },
    compoundVariants: [
      { variant: "weak", tone: "primary", className: "bg-primary/16 text-accent-foreground" },
      { variant: "weak", tone: "success", className: "bg-success/16 text-success-text" },
      { variant: "weak", tone: "warning", className: "bg-warning/16 text-warning-text" },
      { variant: "weak", tone: "danger", className: "bg-destructive/16 text-destructive-strong" },
      { variant: "weak", tone: "neutral", className: "bg-muted-foreground/16 text-secondary-foreground" },
      { variant: "fill", tone: "primary", className: "bg-primary text-primary-foreground" },
      { variant: "fill", tone: "success", className: "bg-success text-primary-foreground" },
      { variant: "fill", tone: "warning", className: "bg-warning text-primary-foreground" },
      { variant: "fill", tone: "danger", className: "bg-destructive text-destructive-foreground" },
      { variant: "fill", tone: "neutral", className: "bg-secondary-foreground text-background" },
    ],
    defaultVariants: {
      variant: "weak",
      tone: "primary",
      size: "md",
    },
  },
);

function Badge({
  className,
  variant = "weak",
  tone = "primary",
  size = "md",
  ...props
}: React.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return (
    <span
      data-slot="badge"
      className={cn(badgeVariants({ variant, tone, size, className }))}
      {...props}
    />
  );
}

export { Badge, badgeVariants };
