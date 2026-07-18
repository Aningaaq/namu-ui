"use client";

import * as React from "react";

import { cn } from "@/registry/namu/lib/utils";
import { Button } from "@/registry/namu/ui/button";

const STEPS = [-1, 0, 1, 2] as const;
const STORAGE_KEY = "namu-reading-scale";

/**
 * ReaderControls — the 가⁻/가⁺ font-size stepper. Writes
 * data-reading-scale on <html> (a global reader preference, persisted to
 * localStorage) so every `.prose` container on the page follows.
 */
function ReaderControls({ className, ...props }: React.ComponentProps<"div">) {
  const [step, setStep] = React.useState<number>(0);

  React.useEffect(() => {
    const saved = Number(localStorage.getItem(STORAGE_KEY) ?? "0");
    if (STEPS.includes(saved as (typeof STEPS)[number])) {
      setStep(saved);
      document.documentElement.setAttribute("data-reading-scale", String(saved));
    }
  }, []);

  const apply = (next: number) => {
    setStep(next);
    document.documentElement.setAttribute("data-reading-scale", String(next));
    localStorage.setItem(STORAGE_KEY, String(next));
  };

  return (
    <div
      data-slot="reader-controls"
      role="group"
      aria-label="글자 크기"
      className={cn("inline-flex items-center gap-1", className)}
      {...props}
    >
      <Button
        variant="weak"
        tone="neutral"
        size="icon-sm"
        aria-label="글자 작게"
        disabled={step === STEPS[0]}
        onClick={() => apply(step - 1)}
      >
        <span aria-hidden className="text-[12px] font-bold">
          가
        </span>
      </Button>
      <span className="w-8 text-center text-t7 text-muted-foreground tabular-nums">
        {step === 0 ? "기본" : step > 0 ? `+${step}` : step}
      </span>
      <Button
        variant="weak"
        tone="neutral"
        size="icon-sm"
        aria-label="글자 크게"
        disabled={step === STEPS[STEPS.length - 1]}
        onClick={() => apply(step + 1)}
      >
        <span aria-hidden className="text-[15px] font-bold">
          가
        </span>
      </Button>
    </div>
  );
}

export { ReaderControls };
