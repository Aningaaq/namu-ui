import * as React from "react";
import { Input as InputPrimitive } from "@base-ui/react/input";

import { cn } from "@/registry/namu/lib/utils";

/**
 * Input — FILLED, never outlined. The resting field is a grey chip
 * (bg-input-filled) with no border; the soft blue focus ring is the only
 * focus affordance. Invalid state swaps the fill + ring to destructive
 * tints and stays visible unfocused.
 */
function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      className={cn(
        "h-12 w-full min-w-0 rounded-[14px] bg-input-filled px-4 text-t5 text-foreground outline-none transition-colors duration-100 ease-out-tds",
        "placeholder:text-muted-foreground",
        "focus-visible:ring-3 focus-visible:ring-ring/30",
        "disabled:pointer-events-none disabled:opacity-40",
        "aria-invalid:bg-destructive-weak aria-invalid:ring-3 aria-invalid:ring-destructive/30 aria-invalid:focus-visible:ring-destructive/30",
        "file:inline-flex file:h-full file:border-0 file:bg-transparent file:text-t6 file:font-medium file:text-foreground",
        className,
      )}
      {...props}
    />
  );
}

export interface TextFieldProps
  extends Omit<React.ComponentProps<"input">, "className"> {
  label?: React.ReactNode;
  /** Shown below the field; replaced by `error` when both are set. */
  helper?: React.ReactNode;
  /** Non-empty string marks the input invalid and renders below. */
  error?: string;
  /** Wrapper class. Use `inputClassName` for the input itself. */
  className?: string;
  inputClassName?: string;
}

function TextField({
  label,
  helper,
  error,
  required,
  id: idProp,
  className,
  inputClassName,
  ...props
}: TextFieldProps) {
  const reactId = React.useId();
  const id = idProp ?? reactId;
  const hasError = error != null && error !== "";
  const describedBy = hasError
    ? `${id}-error`
    : helper != null
      ? `${id}-helper`
      : undefined;

  return (
    <div
      data-slot="text-field"
      className={cn("flex w-full flex-col gap-1.5", className)}
    >
      {label != null && (
        <label
          data-slot="text-field-label"
          htmlFor={id}
          className="text-t7 font-medium text-muted-foreground"
        >
          {label}
          {required && (
            <span aria-hidden className="ml-0.5 text-destructive">
              *
            </span>
          )}
        </label>
      )}
      <Input
        {...props}
        id={id}
        required={required}
        aria-invalid={hasError ? true : props["aria-invalid"]}
        aria-describedby={describedBy}
        className={inputClassName}
      />
      {hasError ? (
        <p
          id={`${id}-error`}
          data-slot="text-field-error"
          className="text-t7 text-destructive-weak-foreground"
        >
          {error}
        </p>
      ) : helper != null ? (
        <p
          id={`${id}-helper`}
          data-slot="text-field-helper"
          className="text-t7 text-muted-foreground"
        >
          {helper}
        </p>
      ) : null}
    </div>
  );
}

export { Input, TextField };
