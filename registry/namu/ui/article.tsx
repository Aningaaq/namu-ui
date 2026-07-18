import { cn } from "@/registry/namu/lib/utils";

/**
 * Article — the reading shell. Wraps content in the measured Korean
 * reading register (620px measure, 18px/1.8 body, keep-all) with an
 * editorial header. Body children get `.prose` styling; escape any
 * subtree with `not-prose`.
 *
 * Reader font-size preference rides on data-reading-scale (set here via
 * `readingScale`, or globally by ReaderControls).
 */
export interface ArticleProps
  extends Omit<React.ComponentProps<"article">, "title"> {
  title?: React.ReactNode;
  /** Lead paragraph under the title. */
  description?: React.ReactNode;
  /** e.g. 홍길동 · or an avatar row. */
  byline?: React.ReactNode;
  /** Display date string (already formatted). */
  date?: React.ReactNode;
  /** -1 | 0 | 1 | 2 → 16/18/20/22px body. */
  readingScale?: -1 | 0 | 1 | 2;
  /** Editorial serif voice for the body. */
  serif?: boolean;
  /** 720px measure for media-heavy pieces. */
  wide?: boolean;
  /** Loose 2em paragraph rhythm. */
  loose?: boolean;
}

function Article({
  className,
  title,
  description,
  byline,
  date,
  readingScale,
  serif,
  wide,
  loose,
  children,
  ...props
}: ArticleProps) {
  return (
    <article
      data-slot="article"
      data-reading-scale={readingScale}
      className={cn("mx-auto w-full px-6", className)}
      style={{
        maxWidth: wide
          ? "calc(var(--measure-wide) + 48px)"
          : "calc(var(--measure-reading) + 48px)",
      }}
      {...props}
    >
      {(title || description || byline || date) && (
        <header data-slot="article-header" className="mb-10 flex flex-col gap-3">
          {title && (
            <h1
              className="font-heading text-[length:var(--reading-r1)] leading-[var(--reading-r1-lh)] font-bold"
              style={{ letterSpacing: "var(--tracking-heading)" }}
            >
              {title}
            </h1>
          )}
          {description && (
            <p className="text-[length:var(--reading-lead)] leading-[var(--reading-lead-lh)] text-muted-foreground">
              {description}
            </p>
          )}
          {(byline || date) && (
            <div className="mt-1 flex items-center gap-2 text-[length:var(--reading-caption)] leading-[var(--reading-caption-lh)] text-muted-foreground">
              {byline}
              {byline && date && <span aria-hidden>·</span>}
              {date}
            </div>
          )}
        </header>
      )}
      <div
        data-slot="article-body"
        className={cn(
          "prose",
          serif && "prose-serif",
          wide && "prose-wide",
          loose && "prose-loose",
        )}
      >
        {children}
      </div>
    </article>
  );
}

/** Bare `.prose` wrapper for MDX/CMS bodies without the Article chrome. */
function Prose({
  className,
  serif,
  wide,
  loose,
  ...props
}: React.ComponentProps<"div"> & {
  serif?: boolean;
  wide?: boolean;
  loose?: boolean;
}) {
  return (
    <div
      data-slot="prose"
      className={cn(
        "prose",
        serif && "prose-serif",
        wide && "prose-wide",
        loose && "prose-loose",
        className,
      )}
      {...props}
    />
  );
}

export { Article, Prose };
