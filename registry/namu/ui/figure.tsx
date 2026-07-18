import { cn } from "@/registry/namu/lib/utils";

/**
 * Figure — image/video with a centered muted caption. Inside `.prose`
 * the spacing comes from the register; standalone usage carries its own
 * caption styling (same values).
 *
 * `outset` lets media breathe past the text measure on wide screens —
 * the classic editorial move for photography.
 */
export interface FigureProps extends React.ComponentProps<"figure"> {
  src?: string;
  alt?: string;
  caption?: React.ReactNode;
  /** true → modest outset on md+; "full" → viewport-wide bleed. */
  outset?: boolean | "full";
}

function Figure({
  className,
  src,
  alt = "",
  caption,
  outset,
  children,
  ...props
}: FigureProps) {
  return (
    <figure
      data-slot="figure"
      className={cn(
        "my-8",
        outset === true && "md:-mx-12",
        outset === "full" &&
          "relative left-1/2 w-screen max-w-none -translate-x-1/2 md:px-6",
        className,
      )}
      {...props}
    >
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={alt}
          className={cn("w-full", outset !== "full" && "rounded-md")}
        />
      ) : (
        children
      )}
      {caption && (
        <figcaption className="mt-3 text-center text-[length:var(--reading-caption)] leading-[var(--reading-caption-lh)] text-prose-muted">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

export { Figure };
