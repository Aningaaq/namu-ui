import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/registry/namu/lib/utils";

/**
 * MarketDelta — KR market-direction chip.
 *
 * Convention is hard-coded Korean: up = red, down = blue (independent
 * --market-* tokens; never success/destructive). Direction is NEVER
 * color-only: a ▲/▼/± glyph always renders alongside the number, and an
 * aria-label spells it out (상승/하락/보합).
 *
 * Formatting here is display-only — the value must be computed upstream.
 */
const marketDeltaVariants = cva(
  "inline-flex shrink-0 items-center gap-0.5 font-semibold tabular-nums whitespace-nowrap",
  {
    variants: {
      variant: {
        /** Bare colored text (table cells, list captions). */
        text: "",
        /** Weak pill chip (heroes, summaries). */
        chip: "rounded-full",
      },
      direction: {
        up: "",
        down: "",
        flat: "",
      },
      size: {
        sm: "text-t7",
        md: "text-t6",
        lg: "text-t5",
      },
    },
    compoundVariants: [
      { variant: "text", direction: "up", className: "text-market-up" },
      { variant: "text", direction: "down", className: "text-market-down" },
      { variant: "text", direction: "flat", className: "text-market-flat" },
      {
        variant: "chip",
        direction: "up",
        className: "bg-market-up-weak text-market-up-text",
      },
      {
        variant: "chip",
        direction: "down",
        className: "bg-market-down-weak text-market-down-text",
      },
      {
        variant: "chip",
        direction: "flat",
        className: "bg-muted text-market-flat",
      },
      { variant: "chip", size: "sm", className: "h-[20px] px-1.5" },
      { variant: "chip", size: "md", className: "h-[24px] px-2" },
      { variant: "chip", size: "lg", className: "h-[28px] px-2.5" },
    ],
    defaultVariants: {
      variant: "text",
      direction: "flat",
      size: "md",
    },
  },
);

const GLYPH = { up: "▲", down: "▼", flat: "±" } as const;
const LABEL = { up: "상승", down: "하락", flat: "보합" } as const;

type Direction = "up" | "down" | "flat";

export interface MarketDeltaProps
  extends Omit<React.ComponentProps<"span">, "children">,
    Omit<VariantProps<typeof marketDeltaVariants>, "direction"> {
  /** Signed value; its sign decides the direction unless `direction` is set. */
  value: number;
  /** "percent" → 8.95% · "raw" → the number as given. */
  format?: "percent" | "raw";
  /** Decimal places (default 2 for percent, 0 for raw). */
  decimals?: number;
  /** Override the sign-derived direction (e.g. flat band around zero). */
  direction?: Direction;
}

function MarketDelta({
  className,
  value,
  format = "percent",
  decimals,
  direction,
  variant = "text",
  size = "md",
  ...props
}: MarketDeltaProps) {
  const dir: Direction =
    direction ?? (value > 0 ? "up" : value < 0 ? "down" : "flat");
  const places = decimals ?? (format === "percent" ? 2 : 0);
  const magnitude = Math.abs(value).toLocaleString("ko-KR", {
    minimumFractionDigits: places,
    maximumFractionDigits: places,
  });
  const text = format === "percent" ? `${magnitude}%` : magnitude;

  return (
    <span
      data-slot="market-delta"
      data-direction={dir}
      aria-label={`${LABEL[dir]} ${text}`}
      className={cn(
        marketDeltaVariants({ variant, direction: dir, size, className }),
      )}
      {...props}
    >
      <span aria-hidden data-slot="market-delta-glyph" className="text-[0.8em]">
        {GLYPH[dir]}
      </span>
      {text}
    </span>
  );
}

export { MarketDelta, marketDeltaVariants };
