"use client";

import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";

import { cn } from "@/registry/namu/lib/utils";

/**
 * Dialog — Toss-flavored confirm popup.
 *
 * Centered card on a scrim: bg-popover, 24px radius, NO border/ring —
 * separation is surface + overlay only. Enter/exit run on Base UI's
 * [data-starting-style]/[data-ending-style] CSS transitions: fade +
 * scale(0.97) + 8px rise, 200ms ease-expo. The centering translate and
 * the enter offset share the `translate` property, so the starting
 * offset is expressed as calc(-50% + 8px).
 *
 * No corner X — Toss dialogs close through the footer CTAs. Footer
 * convention: double CTA (weak neutral cancel + fill confirm, size xl)
 * in a 2-col grid; a lone child spans full width automatically.
 */
function Dialog(props: DialogPrimitive.Root.Props) {
  return <DialogPrimitive.Root data-slot="dialog" {...props} />;
}

function DialogTrigger(props: DialogPrimitive.Trigger.Props) {
  return <DialogPrimitive.Trigger data-slot="dialog-trigger" {...props} />;
}

function DialogPortal(props: DialogPrimitive.Portal.Props) {
  return <DialogPrimitive.Portal data-slot="dialog-portal" {...props} />;
}

function DialogClose(props: DialogPrimitive.Close.Props) {
  return <DialogPrimitive.Close data-slot="dialog-close" {...props} />;
}

function DialogOverlay({
  className,
  ...props
}: DialogPrimitive.Backdrop.Props) {
  return (
    <DialogPrimitive.Backdrop
      data-slot="dialog-overlay"
      className={cn(
        "fixed inset-0 z-50 bg-overlay transition-opacity duration-200 ease-out-tds",
        "data-[starting-style]:opacity-0 data-[ending-style]:opacity-0",
        className,
      )}
      {...props}
    />
  );
}

function DialogContent({
  className,
  children,
  ...props
}: DialogPrimitive.Popup.Props) {
  return (
    <DialogPortal>
      <DialogOverlay />
      <DialogPrimitive.Popup
        data-slot="dialog-content"
        className={cn(
          "fixed top-1/2 left-1/2 z-50 w-[calc(100%-48px)] max-w-sm -translate-x-1/2 -translate-y-1/2 rounded-2xl bg-popover p-6 text-popover-foreground outline-none",
          "transition-[opacity,translate,scale] duration-200 ease-expo",
          "data-[starting-style]:translate-y-[calc(-50%+8px)] data-[starting-style]:scale-[0.97] data-[starting-style]:opacity-0",
          "data-[ending-style]:translate-y-[calc(-50%+8px)] data-[ending-style]:scale-[0.97] data-[ending-style]:opacity-0",
          className,
        )}
        {...props}
      >
        {children}
      </DialogPrimitive.Popup>
    </DialogPortal>
  );
}

function DialogTitle({ className, ...props }: DialogPrimitive.Title.Props) {
  return (
    <DialogPrimitive.Title
      data-slot="dialog-title"
      className={cn("text-t4 font-bold", className)}
      {...props}
    />
  );
}

function DialogDescription({
  className,
  ...props
}: DialogPrimitive.Description.Props) {
  return (
    <DialogPrimitive.Description
      data-slot="dialog-description"
      className={cn("mt-1 text-t6 text-muted-foreground", className)}
      {...props}
    />
  );
}

function DialogFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="dialog-footer"
      className={cn(
        "mt-6 grid grid-cols-2 gap-2 [&>*:only-child]:col-span-full",
        className,
      )}
      {...props}
    />
  );
}

export {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
};
