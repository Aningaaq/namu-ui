import { cva, type VariantProps } from "class-variance-authority";

import { formatKRW, formatKRWCompact } from "@/registry/namu/lib/format-krw";
import { cn } from "@/registry/namu/lib/utils";

/**
 * Amount — hero KRW display. Display-only: the value is computed upstream.
 *
 * Not a delta: negative values keep the foreground color — direction is
 * MarketDelta's job. Standalone hero figures stay proportional; set `live`
 * on numbers that update in place or align in columns (adds tabular-nums).
 */
const amountVariants = cva("font-bold text-foreground", {
  variants: {
    size: {
      sm: "text-t5",
      md: "text-t3",
      lg: "text-t2",
      xl: "text-t1",
    },
    live: {
      true: "tabular-nums",
      false: "",
    },
  },
  defaultVariants: {
    size: "md",
    live: false,
  },
});

export interface AmountProps
  extends Omit<React.ComponentProps<"span">, "style" | "children">,
    VariantProps<typeof amountVariants> {
  /** Whole-won amount. */
  value: number;
  /** "symbol" → ₩12,345,678 · "suffix" → 12,345,678원 · "none" → 12,345,678 */
  style?: "symbol" | "suffix" | "none";
  /** 만/억/조 grouping (1,234만원) for glanceable sums; style "none" drops 원. */
  compact?: boolean;
  /** Explicit "+" on positive values. */
  signed?: boolean;
}

function Amount({
  className,
  value,
  style = "symbol",
  compact = false,
  signed = false,
  size = "md",
  live = false,
  ...props
}: AmountProps) {
  const text = compact
    ? formatKRWCompact(value, { suffix: style !== "none", signed })
    : formatKRW(value, { style, signed });

  return (
    <span
      data-slot="amount"
      className={cn(amountVariants({ size, live, className }))}
      {...props}
    >
      {text}
    </span>
  );
}

export { Amount, amountVariants };
