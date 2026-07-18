import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/registry/namu/lib/utils";

/**
 * PullQuote — the three measured Korean editorial registers:
 *  - display: centered, display face (brand-aware via --font-heading)
 *  - rule:    strong left rule, in-flow
 *  - boxed:   quiet muted panel
 * No italics — Hangul has no italic tradition; emphasis comes from
 * size, face, and structure.
 */
const pullQuoteVariants = cva("my-10", {
  variants: {
    variant: {
      display:
        "text-center font-heading text-[length:var(--reading-quote)] leading-[var(--reading-quote-lh)] font-semibold text-foreground",
      rule: "border-l-[3px] border-foreground py-1 pl-5 text-[length:var(--reading-lead)] leading-[var(--reading-lead-lh)] font-medium text-secondary-foreground",
      boxed:
        "rounded-lg bg-muted p-6 text-[length:var(--reading-lead)] leading-[var(--reading-lead-lh)] font-medium text-secondary-foreground",
    },
  },
  defaultVariants: { variant: "display" },
});

export interface PullQuoteProps
  extends Omit<React.ComponentProps<"blockquote">, "cite">,
    VariantProps<typeof pullQuoteVariants> {
  /** Attribution line below the quote. */
  cite?: React.ReactNode;
}

function PullQuote({
  className,
  variant = "display",
  cite,
  children,
  ...props
}: PullQuoteProps) {
  return (
    <blockquote
      data-slot="pull-quote"
      className={cn(
        "not-prose border-0",
        pullQuoteVariants({ variant }),
        className,
      )}
      {...props}
    >
      {variant === "display" && (
        <span
          aria-hidden
          className="mb-2 block text-[1.6em] leading-none text-prose-muted"
        >
          “
        </span>
      )}
      {children}
      {cite && (
        <footer className="mt-3 text-[length:var(--reading-caption)] leading-[var(--reading-caption-lh)] font-normal text-prose-muted">
          {cite}
        </footer>
      )}
    </blockquote>
  );
}

export { PullQuote, pullQuoteVariants };
