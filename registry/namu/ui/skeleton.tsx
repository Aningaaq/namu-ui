import { cn } from "@/registry/namu/lib/utils";

/**
 * Skeleton — pulsing placeholder block. Default radius is 12px; match the
 * slot being replaced via className (rounded-full for avatars, rounded-lg
 * for cards, rounded-xs for caption lines).
 */
function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      className={cn("animate-pulse rounded-md bg-secondary", className)}
      {...props}
    />
  );
}

export { Skeleton };
