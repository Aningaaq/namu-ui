"use client";

import { Radio as RadioPrimitive } from "@base-ui/react/radio";
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group";

import { cn } from "@/registry/namu/lib/utils";

function RadioGroup({ className, ...props }: RadioGroupPrimitive.Props) {
  return (
    <RadioGroupPrimitive
      data-slot="radio-group"
      className={cn("grid gap-3", className)}
      {...props}
    />
  );
}

/**
 * Checked is a pure box-shadow morph: the 2px hairline ring thickens to a
 * 6px primary ring, collapsing inward until the center reads as the dot —
 * one animated property, no transform. The indicator only pins the center
 * crisp white so the dot doesn't inherit whatever surface sits behind.
 * The ::after pad extends the 20px control to a 44px touch target.
 */
function RadioGroupItem({ className, ...props }: RadioPrimitive.Root.Props) {
  return (
    <RadioPrimitive.Root
      data-slot="radio-group-item"
      className={cn(
        "peer relative flex aspect-square size-5 shrink-0 items-center justify-center rounded-full bg-transparent shadow-[inset_0_0_0_2px_var(--border)] outline-none transition-[box-shadow] duration-200 ease-out-tds after:absolute after:-inset-3 focus-visible:ring-3 focus-visible:ring-ring/30 disabled:cursor-not-allowed disabled:opacity-40 data-checked:shadow-[inset_0_0_0_6px_var(--primary)]",
        className,
      )}
      {...props}
    >
      <RadioPrimitive.Indicator
        data-slot="radio-group-indicator"
        className="size-2 rounded-full bg-primary-foreground"
      />
    </RadioPrimitive.Root>
  );
}

export { RadioGroup, RadioGroupItem };
