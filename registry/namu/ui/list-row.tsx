"use client";

import { ChevronRight } from "lucide-react";

import { cn } from "@/registry/namu/lib/utils";

/**
 * ListRow — the most Toss-identifying pattern; no shadcn equivalent.
 *
 * A full-bleed row with the signature 24px gutter, an optional leading
 * icon, title + description on the left, value + caption on the right,
 * and a chevron affordance when interactive. Never draws dividers —
 * rows separate by whitespace alone.
 *
 * The pressed state is an INSET overlay (::after with 12px radius and
 * small margins), not a full-bleed highlight — the row lights up like a
 * floating chip under the finger.
 */
export interface ListRowProps
  extends Omit<React.ComponentProps<"button">, "value" | "title"> {
  /** Leading slot, typically a 24px icon or asset logo. */
  icon?: React.ReactNode;
  title: React.ReactNode;
  description?: React.ReactNode;
  /** Right-aligned primary value. */
  value?: React.ReactNode;
  /** Right-aligned caption under the value (e.g. a MarketDelta). */
  valueCaption?: React.ReactNode;
  /** Show the trailing chevron. Defaults to true when onClick is set. */
  chevron?: boolean;
  /** Render as a non-interactive div (no press state, no chevron). */
  static?: boolean;
}

function ListRow({
  className,
  icon,
  title,
  description,
  value,
  valueCaption,
  chevron,
  static: isStatic,
  children,
  ...props
}: ListRowProps) {
  const interactive = !isStatic;
  const showChevron = chevron ?? (interactive && props.onClick !== undefined);

  const content = (
    <>
      {icon != null && (
        <span
          data-slot="list-row-icon"
          className="flex size-6 shrink-0 items-center justify-center [&_svg]:size-6"
        >
          {icon}
        </span>
      )}
      <span className="flex min-w-0 grow flex-col items-start text-left">
        <span
          data-slot="list-row-title"
          className="text-t5 font-medium text-secondary-foreground"
        >
          {title}
        </span>
        {description != null && (
          <span
            data-slot="list-row-description"
            className="mt-[3px] text-t7 text-muted-foreground"
          >
            {description}
          </span>
        )}
      </span>
      {(value != null || valueCaption != null) && (
        <span className="flex shrink-0 flex-col items-end text-right">
          {value != null && (
            <span
              data-slot="list-row-value"
              className="text-t5 font-semibold text-foreground tabular-nums"
            >
              {value}
            </span>
          )}
          {valueCaption != null && (
            <span
              data-slot="list-row-caption"
              className="mt-[3px] text-t7 text-muted-foreground tabular-nums"
            >
              {valueCaption}
            </span>
          )}
        </span>
      )}
      {showChevron && (
        <ChevronRight
          aria-hidden
          className="ml-0 size-4 shrink-0 text-muted-foreground/70"
        />
      )}
      {children}
    </>
  );

  const baseClass = cn(
    "relative isolate flex w-full min-h-14 items-center gap-4 px-6 py-3.5",
    className,
  );

  if (!interactive) {
    return (
      <div data-slot="list-row" className={baseClass}>
        {content}
      </div>
    );
  }

  return (
    <button
      type="button"
      data-slot="list-row"
      className={cn(
        baseClass,
        "cursor-pointer outline-none select-none",
        // Inset press highlight: 4px/6px margins, 12px radius, behind content.
        "after:absolute after:inset-x-1.5 after:inset-y-1 after:-z-10 after:rounded-md after:bg-transparent after:transition-colors after:duration-100 after:ease-out-tds",
        "active:after:bg-press",
        "focus-visible:after:ring-3 focus-visible:after:ring-ring/30",
      )}
      {...props}
    >
      {content}
    </button>
  );
}

export { ListRow };
