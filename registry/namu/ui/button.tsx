import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/registry/namu/lib/utils";

/**
 * Button — Toss-flavored variant matrix.
 *
 * `variant` (fill/weak/ghost/link) × `tone` (primary/danger/neutral/inverse),
 * not the stock shadcn default/outline/ghost set. Weak = 50-tone tinted
 * background + toned text; press feedback is a 100ms background shift
 * (never a transform, never `transition: all`).
 *
 * Sizes map to the shared height scale 32/38/48/56 with per-size radii
 * 8/10/14/16. `xl` (56px) is the default CTA size in Toss layouts; the
 * component default is `lg` for in-flow usage — reach for `xl` +
 * `display="block"` on primary screen actions.
 */
const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center font-semibold whitespace-nowrap select-none outline-none transition-colors duration-100 ease-out-tds focus-visible:ring-3 focus-visible:ring-ring/30 disabled:pointer-events-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        fill: "",
        weak: "",
        ghost: "bg-transparent active:bg-press",
        link: "h-auto bg-transparent p-0 underline-offset-4 hover:underline",
      },
      tone: {
        primary: "",
        danger: "",
        neutral: "",
        inverse: "",
      },
      size: {
        sm: "h-8 gap-1 rounded-sm px-2.5 text-t7 [&_svg:not([class*='size-'])]:size-3.5",
        md: "h-[38px] gap-1.5 rounded-[10px] px-3.5 text-t6",
        lg: "h-12 gap-1.5 rounded-[14px] px-4 text-t6",
        xl: "h-14 gap-2 rounded-lg px-6 text-t5",
        icon: "size-12 rounded-[14px]",
        "icon-sm": "size-8 rounded-sm [&_svg:not([class*='size-'])]:size-3.5",
      },
      /** inline = in-flow · block = full-width · full = edge-to-edge (no radius) */
      display: {
        inline: "",
        block: "flex w-full",
        full: "flex w-full rounded-none",
      },
    },
    compoundVariants: [
      // fill
      {
        variant: "fill",
        tone: "primary",
        className:
          "bg-primary text-primary-foreground hover:bg-primary/90 active:bg-primary-strong disabled:bg-primary-disabled disabled:text-primary-foreground",
      },
      {
        variant: "fill",
        tone: "danger",
        className:
          "bg-destructive text-destructive-foreground hover:bg-destructive/90 active:bg-destructive-strong disabled:opacity-40",
      },
      {
        variant: "fill",
        tone: "neutral",
        className:
          "bg-secondary text-secondary-foreground active:bg-secondary-strong disabled:opacity-40",
      },
      {
        variant: "fill",
        tone: "inverse",
        className:
          "bg-inverse text-inverse-foreground active:bg-inverse/85 disabled:opacity-40",
      },
      // weak: 50-tone bg + toned text; pressed = 25%-alpha accent
      {
        variant: "weak",
        tone: "primary",
        className:
          "bg-primary-weak text-primary-weak-foreground active:bg-primary/25 disabled:opacity-40",
      },
      {
        variant: "weak",
        tone: "danger",
        className:
          "bg-destructive-weak text-destructive-weak-foreground active:bg-destructive/25 disabled:opacity-40",
      },
      {
        variant: "weak",
        tone: "neutral",
        className:
          "bg-secondary text-secondary-foreground active:bg-secondary-strong disabled:opacity-40",
      },
      {
        variant: "weak",
        tone: "inverse",
        className:
          "bg-muted text-foreground active:bg-secondary-strong disabled:opacity-40",
      },
      // ghost / link tones
      { variant: "ghost", tone: "primary", className: "text-primary disabled:opacity-40" },
      { variant: "ghost", tone: "danger", className: "text-destructive disabled:opacity-40" },
      { variant: "ghost", tone: "neutral", className: "text-secondary-foreground disabled:opacity-40" },
      { variant: "ghost", tone: "inverse", className: "text-foreground disabled:opacity-40" },
      { variant: "link", tone: "primary", className: "text-primary disabled:opacity-40" },
      { variant: "link", tone: "danger", className: "text-destructive disabled:opacity-40" },
      { variant: "link", tone: "neutral", className: "text-muted-foreground disabled:opacity-40" },
      { variant: "link", tone: "inverse", className: "text-foreground disabled:opacity-40" },
    ],
    defaultVariants: {
      variant: "fill",
      tone: "primary",
      size: "lg",
      display: "inline",
    },
  },
);

function Button({
  className,
  variant = "fill",
  tone = "primary",
  size = "lg",
  display = "inline",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, tone, size, display, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
