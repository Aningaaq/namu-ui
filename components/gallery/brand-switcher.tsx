"use client";

import * as React from "react";

import { Button } from "@/registry/namu/ui/button";

const BRANDS = [
  { id: null, label: "기본" },
  { id: "ink", label: "잉크" },
  { id: "moran", label: "모란" },
] as const;

/**
 * Gallery-only brand cycler: sets data-brand on <html>. Resets on hard
 * reload by design — it's a demo surface, not persisted preference.
 */
export function BrandSwitcher() {
  const [index, setIndex] = React.useState(0);

  const cycle = () => {
    const next = (index + 1) % BRANDS.length;
    setIndex(next);
    const brand = BRANDS[next].id;
    if (brand) document.documentElement.setAttribute("data-brand", brand);
    else document.documentElement.removeAttribute("data-brand");
  };

  return (
    <Button
      variant="weak"
      tone="neutral"
      size="sm"
      aria-label={`브랜드 전환 (현재: ${BRANDS[index].label})`}
      onClick={cycle}
    >
      {BRANDS[index].label}
    </Button>
  );
}
