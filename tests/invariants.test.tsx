/**
 * namu-ui invariants — the golden-gate style checks that keep the system
 * honest. Static and offline: no network, no scaffolding.
 */
import { execSync } from "node:child_process";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";

import {
  easing as tokenEasing,
  duration as tokenDuration,
  springs as tokenSprings,
  brands,
  brandBlocks,
  readingScale,
  readingTypography,
  runtimeVars,
} from "@/registry/namu/tokens";
import { easing, duration, springs } from "@/registry/namu/lib/motion";
import { MarketDelta } from "@/registry/namu/ui/market-delta";

const root = join(__dirname, "..");
const read = (p: string) => readFileSync(join(root, p), "utf8");

const registryFiles = (() => {
  const out: string[] = [];
  const walk = (dir: string) => {
    for (const e of readdirSync(join(root, dir), { withFileTypes: true })) {
      const p = `${dir}/${e.name}`;
      if (e.isDirectory()) walk(p);
      else if (/\.(tsx?|css)$/.test(e.name)) out.push(p);
    }
  };
  walk("registry");
  return out;
})();

describe("generated artifacts are in sync with tokens.ts", () => {
  const GENERATED = [
    "registry/namu/styles/tokens.css",
    "registry/namu/styles/brands.css",
    "registry/namu/styles/prose.css",
    "core/namu-core.css",
    "core/namu-core-selfhost.css",
    "public/core/namu-core.css",
    "public/core/namu-core-selfhost.css",
    "registry.json",
    "public/llms.txt",
    "public/llms/design.md",
    "public/llms/migration.md",
    "public/llms/components.md",
  ];
  it("regenerating changes nothing (commit `npm run gen` output)", () => {
    const before = GENERATED.map(read);
    // Same order as `npm run gen` — prose BEFORE core (core inlines it).
    execSync("npx tsx scripts/build-tokens.ts", { cwd: root, stdio: "pipe" });
    execSync("npx tsx scripts/build-prose.ts", { cwd: root, stdio: "pipe" });
    execSync("npx tsx scripts/build-core.ts", { cwd: root, stdio: "pipe" });
    execSync("npx tsx scripts/build-registry.ts", { cwd: root, stdio: "pipe" });
    execSync("npx tsx scripts/build-llms.ts", { cwd: root, stdio: "pipe" });
    const after = GENERATED.map(read);
    GENERATED.forEach((f, i) => {
      expect(after[i], `${f} was stale — run npm run gen and commit`).toBe(
        before[i],
      );
    });
  }, 30_000);

  it("dark defines exactly the mode-dependent subset of light", () => {
    const light = runtimeVars("light");
    const dark = runtimeVars("dark");
    for (const key of Object.keys(dark)) {
      expect(light[key], `dark-only var ${key} missing in light`).toBeDefined();
    }
  });

  it("registry.json item files all exist on disk", () => {
    const registry = JSON.parse(read("registry.json"));
    for (const item of registry.items) {
      for (const f of item.files ?? []) {
        expect(() => read(f.path), `${item.name}: missing ${f.path}`).not.toThrow();
      }
    }
  });
});

describe("brand axis", () => {
  it("every brand emits light + dark blocks over the identical slot set", () => {
    const blocks = brandBlocks();
    for (const name of Object.keys(brands)) {
      const light = blocks[`[data-brand="${name}"]`];
      const dark =
        blocks[`.dark [data-brand="${name}"], [data-brand="${name}"].dark`];
      expect(light, `${name}: light block missing`).toBeDefined();
      expect(dark, `${name}: dark compound missing`).toBeDefined();
      expect(Object.keys(dark).sort(), `${name}: slot parity`).toEqual(
        Object.keys(light).sort(),
      );
      for (const [k, v] of Object.entries(dark)) {
        expect(v, `${name} dark ${k} unresolved`).toBeTruthy();
      }
    }
  });

  it("brands never touch the market axis or shadows", () => {
    for (const [name, delta] of Object.entries(brands)) {
      for (const k of [
        ...Object.keys(delta.light),
        ...Object.keys(delta.dark ?? {}),
      ]) {
        expect(k.startsWith("--market"), `${name} touches ${k}`).toBe(false);
        expect(k.startsWith("--shadow"), `${name} touches ${k}`).toBe(false);
      }
    }
  });

  it("brands.css carries the dark compound selectors", () => {
    const css = read("registry/namu/styles/brands.css");
    for (const name of Object.keys(brands)) {
      expect(css).toContain(`[data-brand="${name}"]`);
      expect(css).toContain(`.dark [data-brand="${name}"]`);
    }
  });
});

describe("reading register", () => {
  it("body/lead leading stays at or above the KR long-form floor", () => {
    expect(readingScale.body.lineHeight).toBeGreaterThanOrEqual(1.7);
    expect(readingScale.lead.lineHeight).toBeGreaterThanOrEqual(1.6);
    expect(readingScale.quote.lineHeight).toBeGreaterThanOrEqual(1.6);
  });

  it("reader steps never drop body below 16px (KR a11y floor)", () => {
    for (const px of Object.values(readingTypography.readerSteps)) {
      expect(px).toBeGreaterThanOrEqual(16);
    }
  });

  it("prose is cascade-layered so base loses and utilities win", () => {
    // The layering IS the correctness mechanism (zero-specificity prose
    // rules would otherwise lose to unlayered base element rules).
    const globals = read("app/globals.css");
    expect(globals).toMatch(/base\.css"\s+layer\(base\)/);
    expect(globals).toMatch(/prose\.css"\s+layer\(components\)/);
    for (const f of ["core/namu-core.css", "core/namu-core-selfhost.css"]) {
      const core = read(f);
      expect(core, f).toContain("@layer namu-base, namu-prose;");
      expect(core, f).toMatch(/@layer namu-base \{/);
      expect(core, f).toMatch(/@layer namu-prose \{/);
    }
    // Every prose element rule keeps the zero-specificity + escape shape.
    const prose = read("registry/namu/styles/prose.css");
    expect(prose).toContain(':not(:where([class~="not-prose"]');
  });

  it("prose scopes keep-all to the container, not globally", () => {
    const prose = read("registry/namu/styles/prose.css");
    expect(prose).toMatch(/\.prose \{[^}]*word-break: keep-all/);
  });
});

describe("motion.ts mirrors tokens.ts", () => {
  it("easings match", () => {
    expect(easing.tds).toBe(tokenEasing.tds);
    expect(easing.outTds).toBe(tokenEasing["out-tds"]);
    expect(easing.expo).toBe(tokenEasing.expo);
    expect(easing.back).toBe(tokenEasing.back);
    expect(easing.standard).toBe(tokenEasing.standard);
  });
  it("durations match", () => {
    for (const [k, v] of Object.entries(tokenDuration)) {
      expect(`${duration[k as keyof typeof duration]}ms`).toBe(v);
    }
  });
  it("springs match", () => {
    for (const [k, v] of Object.entries(tokenSprings)) {
      const s = springs[k as keyof typeof springs];
      expect({ stiffness: s.stiffness, damping: s.damping }).toEqual(v);
    }
  });
});

describe("static lints over registry sources", () => {
  it("never `transition: all` / transition-all", () => {
    const stripComments = (src: string) =>
      src.replace(/\/\*[\s\S]*?\*\//g, "").replace(/^\s*\/\/.*$/gm, "");
    for (const f of registryFiles) {
      const src = stripComments(read(f));
      expect(src, f).not.toMatch(/transition:\s*all/);
      expect(src, f).not.toMatch(/\btransition-all\b/);
    }
  });

  it("interactive components style :focus-visible", () => {
    const interactive = registryFiles.filter((f) => {
      if (!f.endsWith(".tsx")) return false;
      const src = read(f);
      return /ButtonPrimitive|<button|useRender|role="button"/.test(src);
    });
    expect(interactive.length).toBeGreaterThan(0);
    for (const f of interactive) {
      expect(read(f), `${f} lacks focus-visible styling`).toMatch(
        /focus-visible/,
      );
    }
  });

  it("no dark-mode shadows (elevation = surface, not shadow)", () => {
    for (const f of registryFiles) {
      expect(read(f), f).not.toMatch(/dark:shadow/);
    }
    // The shadow vars themselves must collapse to none in dark.
    const dark = runtimeVars("dark");
    for (const k of ["--shadow-float-s", "--shadow-float-m", "--shadow-float-l"]) {
      expect(dark[k]).toBe("0 0 rgba(0, 0, 0, 0)");
    }
  });

  it("market tokens never alias success/destructive", () => {
    const light = runtimeVars("light");
    expect(light["--market-up"]).toBe(light["--destructive"]); // same hue IS expected (red500)…
    expect(light["--market-up"]).not.toBe(light["--success"]);
    expect(light["--market-down"]).toBe(light["--primary"]); // blue500 shared value…
    // …but they must be independent VARIABLES so either can move alone:
    const tokensCss = read("registry/namu/styles/tokens.css");
    expect(tokensCss).toMatch(/--market-up:\s*#f04452/);
    expect(tokensCss).toMatch(/--market-down:\s*#3182f6/);
    expect(tokensCss).not.toMatch(/--market-up:\s*var\(--destructive\)/);
    expect(tokensCss).not.toMatch(/--market-down:\s*var\(--primary\)/);
  });
});

describe("MarketDelta renders a non-color direction channel", () => {
  it.each([
    [-8.95, "down", "▼", "하락"],
    [8.95, "up", "▲", "상승"],
    [0, "flat", "±", "보합"],
  ])("value %s → %s glyph", (value, dir, glyph, label) => {
    const { container } = render(<MarketDelta value={value as number} />);
    const el = container.querySelector('[data-slot="market-delta"]')!;
    expect(el.getAttribute("data-direction")).toBe(dir);
    expect(el.textContent).toContain(glyph);
    expect(el.getAttribute("aria-label")).toContain(label);
  });

  it("direction override wins (flat band)", () => {
    const { container } = render(
      <MarketDelta value={0.01} direction="flat" />,
    );
    expect(
      container
        .querySelector('[data-slot="market-delta"]')!
        .getAttribute("data-direction"),
    ).toBe("flat");
  });
});
