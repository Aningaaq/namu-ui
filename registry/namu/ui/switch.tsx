"use client";

import { Switch as SwitchPrimitive } from "@base-ui/react/switch";

import { cn } from "@/registry/namu/lib/utils";

/**
 * Switch — 48×28 track. One motion per target: the track transitions
 * color, the thumb transitions transform. The thumb stays
 * primary-foreground (white in both modes) and carries no shadow.
 * The ::after pad extends the 28px track to a 44px touch target.
 */
function Switch({ className, ...props }: SwitchPrimitive.Root.Props) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      className={cn(
        "peer relative inline-flex h-7 w-12 shrink-0 items-center rounded-full bg-secondary-strong outline-none transition-colors duration-200 ease-out-tds after:absolute after:-inset-x-1 after:-inset-y-2 focus-visible:ring-3 focus-visible:ring-ring/30 disabled:cursor-not-allowed disabled:opacity-40 data-checked:bg-primary",
        className,
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className="pointer-events-none block size-6 translate-x-0.5 rounded-full bg-primary-foreground transition-transform duration-200 ease-out-tds data-checked:translate-x-[22px]"
      />
    </SwitchPrimitive.Root>
  );
}

export { Switch };
