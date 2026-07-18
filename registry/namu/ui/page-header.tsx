"use client";

import { ChevronLeft } from "lucide-react";

import { cn } from "@/registry/namu/lib/utils";
import { Button } from "@/registry/namu/ui/button";

/**
 * PageHeader — the Toss "Top" pattern.
 *
 * `bar` is the sticky 60px navigation bar: translucent blur surface, back
 * chevron, trailing action slot. It keeps a 6px edge inset so the 48px
 * back target sits flush; without a back control the title is padded out
 * to the standard 24px gutter. `large` is the in-flow screen title.
 */
export interface PageHeaderProps
  extends Omit<React.ComponentProps<"header">, "title"> {
  title: React.ReactNode;
  /** `large` only: muted line under the title. */
  description?: React.ReactNode;
  /** `bar` only: show the back chevron. */
  back?: boolean;
  onBack?: () => void;
  /** `bar` only: trailing action slot (ghost Button, icon…). */
  right?: React.ReactNode;
  size?: "bar" | "large";
}

function PageHeader({
  className,
  title,
  description,
  back = false,
  onBack,
  right,
  size = "bar",
  ...props
}: PageHeaderProps) {
  if (size === "large") {
    return (
      <header
        data-slot="page-header"
        className={cn("flex flex-col px-6 pt-4 pb-2", className)}
        {...props}
      >
        <h1 data-slot="page-header-title" className="text-t3 font-bold">
          {title}
        </h1>
        {description != null && (
          <p
            data-slot="page-header-description"
            className="mt-1 text-t6 text-muted-foreground"
          >
            {description}
          </p>
        )}
      </header>
    );
  }

  return (
    <header
      data-slot="page-header"
      className={cn(
        "sticky top-0 z-40 flex h-[60px] items-center bg-background/80 px-1.5 backdrop-blur-md",
        className,
      )}
      {...props}
    >
      {back && (
        <Button
          variant="ghost"
          tone="inverse"
          size="icon"
          aria-label="뒤로 가기"
          onClick={onBack}
        >
          <ChevronLeft className="size-6" />
        </Button>
      )}
      <h1
        data-slot="page-header-title"
        className={cn("text-t5 font-bold", !back && "pl-[18px]")}
      >
        {title}
      </h1>
      {right != null && (
        <div
          data-slot="page-header-right"
          className="ml-auto flex items-center pr-4"
        >
          {right}
        </div>
      )}
    </header>
  );
}

export { PageHeader };
