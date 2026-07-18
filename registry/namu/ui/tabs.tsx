"use client";

import { Tabs as TabsPrimitive } from "@base-ui/react/tabs";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/registry/namu/lib/utils";

/**
 * Tabs — two Toss-flavored looks on one primitive.
 *
 * `variant` lives on TabsList and reaches the triggers via the
 * `data-variant` group attribute (triggers never take a variant prop).
 * underline = page-section switcher: hairline under the full list,
 * active tab paints a 2px bar with an inset shadow (currentColor, so it
 * always matches the active text — no ::after geometry to keep in sync).
 * segmented = filled filter pills on `--secondary`, active pill floats
 * on `--popover` + shadow-s (collapses in dark by design).
 */
function Tabs({ className, ...props }: TabsPrimitive.Root.Props) {
  return (
    <TabsPrimitive.Root
      data-slot="tabs"
      className={cn("flex flex-col gap-4", className)}
      {...props}
    />
  );
}

const tabsListVariants = cva("group/tabs-list items-center", {
  variants: {
    variant: {
      underline: "flex w-full shadow-[inset_0_-1px_0_var(--border)]",
      segmented: "inline-flex w-fit rounded-[12px] bg-secondary p-[3px]",
    },
  },
  defaultVariants: {
    variant: "underline",
  },
});

function TabsList({
  className,
  variant = "underline",
  ...props
}: TabsPrimitive.List.Props & VariantProps<typeof tabsListVariants>) {
  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      data-variant={variant}
      className={cn(tabsListVariants({ variant }), className)}
      {...props}
    />
  );
}

function TabsTrigger({ className, ...props }: TabsPrimitive.Tab.Props) {
  return (
    <TabsPrimitive.Tab
      data-slot="tabs-trigger"
      className={cn(
        "inline-flex shrink-0 cursor-pointer items-center justify-center px-4 text-t6 font-semibold whitespace-nowrap text-muted-foreground select-none",
        "outline-none transition-colors ease-out-tds focus-visible:ring-3 focus-visible:ring-ring/30",
        "disabled:pointer-events-none disabled:opacity-40",
        "data-active:text-foreground",
        "group-data-[variant=underline]/tabs-list:py-2.5 group-data-[variant=underline]/tabs-list:duration-100 group-data-[variant=underline]/tabs-list:data-active:shadow-[inset_0_-2px_0_currentColor]",
        "group-data-[variant=segmented]/tabs-list:h-9 group-data-[variant=segmented]/tabs-list:rounded-[10px] group-data-[variant=segmented]/tabs-list:duration-200 group-data-[variant=segmented]/tabs-list:data-active:bg-popover group-data-[variant=segmented]/tabs-list:data-active:shadow-s",
        className,
      )}
      {...props}
    />
  );
}

function TabsContent({ className, ...props }: TabsPrimitive.Panel.Props) {
  return (
    <TabsPrimitive.Panel
      data-slot="tabs-content"
      className={cn(
        "flex-1 rounded-xs outline-none focus-visible:ring-3 focus-visible:ring-ring/30",
        className,
      )}
      {...props}
    />
  );
}

export { Tabs, TabsList, TabsTrigger, TabsContent, tabsListVariants };
