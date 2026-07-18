"use client";

import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";

import { cn } from "@/registry/namu/lib/utils";

/**
 * BottomSheet — the mobile-first modal surface (약관 동의, 선택 시트).
 *
 * Same Base UI dialog primitive as Dialog, different geometry: pinned to
 * the bottom edge, top-rounded 20px, safe-area-aware bottom padding.
 * Enter/exit slide the full sheet height (translate-y-full → 0), 300ms
 * ease-expo, via [data-starting-style]/[data-ending-style]; the scrim
 * fades 200ms. Grabber pill renders by default — pass showGrabber=false
 * for chromeless sheets.
 *
 * Footer sits at the Toss CTA gap (34px) below content; a lone child
 * (the common single xl block CTA) spans full width automatically.
 */
function BottomSheet(props: DialogPrimitive.Root.Props) {
  return <DialogPrimitive.Root data-slot="bottom-sheet" {...props} />;
}

function BottomSheetTrigger(props: DialogPrimitive.Trigger.Props) {
  return (
    <DialogPrimitive.Trigger data-slot="bottom-sheet-trigger" {...props} />
  );
}

function BottomSheetPortal(props: DialogPrimitive.Portal.Props) {
  return <DialogPrimitive.Portal data-slot="bottom-sheet-portal" {...props} />;
}

function BottomSheetClose(props: DialogPrimitive.Close.Props) {
  return <DialogPrimitive.Close data-slot="bottom-sheet-close" {...props} />;
}

function BottomSheetOverlay({
  className,
  ...props
}: DialogPrimitive.Backdrop.Props) {
  return (
    <DialogPrimitive.Backdrop
      data-slot="bottom-sheet-overlay"
      className={cn(
        "fixed inset-0 z-50 bg-overlay transition-opacity duration-200 ease-out-tds",
        "data-[starting-style]:opacity-0 data-[ending-style]:opacity-0",
        className,
      )}
      {...props}
    />
  );
}

function BottomSheetContent({
  className,
  children,
  showGrabber = true,
  ...props
}: DialogPrimitive.Popup.Props & {
  showGrabber?: boolean;
}) {
  return (
    <BottomSheetPortal>
      <BottomSheetOverlay />
      <DialogPrimitive.Popup
        data-slot="bottom-sheet-content"
        className={cn(
          "fixed inset-x-0 bottom-0 z-50 mx-auto w-full max-w-lg rounded-t-xl bg-popover p-6 pb-[max(24px,env(safe-area-inset-bottom))] text-popover-foreground outline-none",
          "transition-[translate] duration-300 ease-expo",
          "data-[starting-style]:translate-y-full data-[ending-style]:translate-y-full",
          className,
        )}
        {...props}
      >
        {showGrabber && (
          <div
            aria-hidden
            data-slot="bottom-sheet-grabber"
            className="mx-auto mb-4 h-1 w-9 rounded-full bg-border"
          />
        )}
        {children}
      </DialogPrimitive.Popup>
    </BottomSheetPortal>
  );
}

function BottomSheetTitle({
  className,
  ...props
}: DialogPrimitive.Title.Props) {
  return (
    <DialogPrimitive.Title
      data-slot="bottom-sheet-title"
      className={cn("text-t4 font-bold", className)}
      {...props}
    />
  );
}

function BottomSheetDescription({
  className,
  ...props
}: DialogPrimitive.Description.Props) {
  return (
    <DialogPrimitive.Description
      data-slot="bottom-sheet-description"
      className={cn("mt-1 text-t6 text-muted-foreground", className)}
      {...props}
    />
  );
}

function BottomSheetFooter({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="bottom-sheet-footer"
      className={cn(
        "mt-[34px] grid grid-cols-2 gap-2 [&>*:only-child]:col-span-full",
        className,
      )}
      {...props}
    />
  );
}

export {
  BottomSheet,
  BottomSheetClose,
  BottomSheetContent,
  BottomSheetDescription,
  BottomSheetFooter,
  BottomSheetOverlay,
  BottomSheetPortal,
  BottomSheetTitle,
  BottomSheetTrigger,
};
