import { cn } from "@/registry/namu/lib/utils";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/registry/namu/ui/card";

/** A titled demo section — one Card per variant group. */
export function Demo({
  title,
  description,
  bleed = false,
  className,
  children,
}: {
  title: string;
  description?: string;
  /** Remove content padding for full-bleed children (e.g. ListRow). */
  bleed?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-t5">{title}</CardTitle>
        {description && <CardDescription>{description}</CardDescription>}
      </CardHeader>
      <CardContent
        className={
          bleed
            ? cn("px-0 pb-2", className)
            : (className ?? "flex flex-wrap items-center gap-3")
        }
      >
        {children}
      </CardContent>
    </Card>
  );
}

/** Page header for a component page. */
export function DemoPageHeader({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <header className="flex flex-col gap-1 px-1 pt-2 pb-4">
      <h1 className="text-t2 font-bold">{title}</h1>
      <p className="text-t6 text-muted-foreground">{description}</p>
    </header>
  );
}
