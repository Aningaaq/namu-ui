"use client";

import { Toast as ToastPrimitive } from "@base-ui/react/toast";

import { cn } from "@/registry/namu/lib/utils";

/**
 * Toast — Toss-style transient status pill.
 *
 * A glass capsule rising from the bottom center; auto-dismisses, swipes
 * down to dismiss. Mount `ToastProvider` around the screen and `Toaster`
 * once; fire from anywhere below the provider via
 * `useToastManager().add({ description: "복사되었어요" })`.
 */

const useToastManager = ToastPrimitive.useToastManager;

function ToastProvider(props: ToastPrimitive.Provider.Props) {
  return <ToastPrimitive.Provider {...props} />;
}

function ToastList() {
  const { toasts } = useToastManager();

  return toasts.map((toast) => (
    <ToastPrimitive.Root
      key={toast.id}
      toast={toast}
      data-slot="toast"
      className={cn(
        // rgba(25,31,40,0.54) + 10px blur is the measured Toss toast glass —
        // a fixed dark surface in BOTH themes, hence the raw value and fixed
        // white text (semantic tokens would flip in dark mode).
        "bg-[rgba(25,31,40,0.54)] backdrop-blur-[10px]",
        "rounded-md px-4 py-3.5 text-t6 font-medium text-white",
        "select-none outline-none focus-visible:ring-3 focus-visible:ring-ring/30",
        // Swipe tracks the finger via Base UI vars on `transform`; enter/exit
        // animate the separate `translate` property so the two never fight.
        "[transform:translateX(var(--toast-swipe-movement-x))_translateY(var(--toast-swipe-movement-y))]",
        "transition-[translate,opacity] duration-200 ease-expo",
        "data-[starting-style]:translate-y-4 data-[starting-style]:opacity-0",
        "data-[ending-style]:translate-y-4 data-[ending-style]:opacity-0",
        "data-[limited]:opacity-0",
      )}
    >
      <ToastPrimitive.Title data-slot="toast-title" className="font-semibold" />
      <ToastPrimitive.Description data-slot="toast-description" />
    </ToastPrimitive.Root>
  ));
}

function Toaster({ className, ...props }: ToastPrimitive.Viewport.Props) {
  return (
    <ToastPrimitive.Portal>
      <ToastPrimitive.Viewport
        data-slot="toast-viewport"
        className={cn(
          "fixed bottom-[calc(24px+env(safe-area-inset-bottom))] left-1/2 z-50 flex w-[calc(100%-40px)] max-w-[400px] -translate-x-1/2 flex-col-reverse items-stretch gap-2",
          "outline-none focus-visible:ring-3 focus-visible:ring-ring/30",
          className,
        )}
        {...props}
      >
        <ToastList />
      </ToastPrimitive.Viewport>
    </ToastPrimitive.Portal>
  );
}

export { ToastProvider, Toaster, useToastManager };
