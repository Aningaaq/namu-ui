/**
 * Generates registry.json from code — the same tokens.ts that generates
 * tokens.css also fills every cssVars block here, so the registry can
 * never drift from the stylesheet. Run via `npm run gen`; output is
 * committed (GitHub-form installs read it raw at git tags), then
 * `shadcn build` emits per-item payloads into public/r/.
 *
 * Dependency design: NO cross-item registryDependencies. Every shadcn
 * project has lib/utils (cn) from init, and `@/registry/namu/*` imports
 * are rewritten to consumer aliases on install — so ui items stand
 * alone, and `namu-base` INLINES the whole foundation payload (config +
 * cssVars + base css + font file) instead of referencing siblings.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { runtimeVars, themeRegistrations } from "../registry/namu/tokens";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (p: string) => readFileSync(join(root, p), "utf8");

/* ---- css object from base.css (flat rules only, by design) ---------- */

function parseFlatCss(css: string): Record<string, Record<string, string>> {
  const noComments = css.replace(/\/\*[\s\S]*?\*\//g, "");
  const out: Record<string, Record<string, string>> = {};
  const ruleRe = /([^{}]+)\{([^{}]*)\}/g;
  for (const m of noComments.matchAll(ruleRe)) {
    const selector = m[1].trim().replace(/\s+/g, " ");
    const decls: Record<string, string> = {};
    for (const d of m[2].split(";")) {
      const i = d.indexOf(":");
      if (i === -1) continue;
      decls[d.slice(0, i).trim()] = d.slice(i + 1).trim().replace(/\s+/g, " ");
    }
    if (selector && Object.keys(decls).length) out[selector] = decls;
  }
  return out;
}

const baseCssObject = parseFlatCss(read("registry/namu/styles/base.css"));

const cssVars = {
  theme: themeRegistrations(),
  light: runtimeVars("light"),
  dark: runtimeVars("dark"),
};

/* ---- items ---------------------------------------------------------- */

const DESIGN_SYSTEM_DESC =
  "namu-ui: Korean-first design system. Borderless surfaces, measured tokens, Pretendard typography, KR market-direction colors (up=red, down=blue).";

// components.json config, captured VERBATIM from a real
// `shadcn init --base base --preset nova` run (immutable after init —
// never hand-tune these values).
const baseConfig = {
  style: "base-nova",
  rsc: true,
  tsx: true,
  tailwind: {
    config: "",
    css: "app/globals.css",
    baseColor: "neutral",
    cssVariables: true,
    prefix: "",
  },
  iconLibrary: "lucide",
  rtl: false,
  menuColor: "default",
  menuAccent: "subtle",
};

const ui = (name: string, description: string, extra: object = {}) => ({
  name,
  type: "registry:ui",
  title: name
    .split("-")
    .map((w) => w[0].toUpperCase() + w.slice(1))
    .join(""),
  description,
  files: [{ path: `registry/namu/ui/${name}.tsx`, type: "registry:ui" }],
  ...extra,
});

const registry = {
  $schema: "https://ui.shadcn.com/schema/registry.json",
  name: "namu",
  homepage: "https://github.com/Aningaaq/namu-ui",
  items: [
    {
      name: "namu-base",
      type: "registry:base",
      title: "namu-ui base",
      description: `${DESIGN_SYSTEM_DESC} One-install foundation: components.json config, full light/dark token set, Korean typography defaults (keep-all, line-height 1.5, tabular numerals), Pretendard font loading.`,
      config: baseConfig,
      cssVars,
      css: baseCssObject,
      files: [
        {
          path: "registry/namu/styles/fonts.css",
          type: "registry:file",
          target: "styles/pretendard.css",
        },
      ],
      docs: "Import styles/pretendard.css at the TOP of your CSS entry (@import must precede other rules): @import \"../styles/pretendard.css\";",
      dependencies: ["@base-ui/react", "class-variance-authority", "clsx", "tailwind-merge", "lucide-react"],
    },
    {
      name: "tokens",
      type: "registry:theme",
      title: "namu tokens",
      description:
        "Theme-only adoption: the full namu-ui light/dark CSS variable set (surfaces, intents, KR market axis, type scale, radii, shadows, easings) for an existing shadcn app. No components, no config changes.",
      cssVars,
    },
    {
      name: "base-styles",
      type: "registry:item",
      title: "namu base styles",
      description:
        "Korean typography element defaults as CSS injection: word-break keep-all scoped to :lang(ko), overflow-wrap anywhere, 1.5 body line-height, focus-visible floor, .tabular-nums.",
      css: baseCssObject,
    },
    {
      name: "font-pretendard",
      type: "registry:item",
      title: "Pretendard font",
      description:
        "Pretendard Variable v1.3.9 (SIL OFL) via CDN dynamic subset — unicode-range slices keep Hangul payloads small. File includes self-hosting instructions for egress-restricted projects.",
      files: [
        {
          path: "registry/namu/styles/fonts.css",
          type: "registry:file",
          target: "styles/pretendard.css",
        },
      ],
      docs: "Import styles/pretendard.css at the TOP of your CSS entry: @import \"../styles/pretendard.css\";",
    },
    {
      name: "core",
      type: "registry:item",
      title: "namu core CSS",
      description:
        "Framework-agnostic bundle for projects WITHOUT Tailwind or React: tokens + Korean typography defaults + helper classes in one stylesheet. Auto dark mode via prefers-color-scheme; force with .light/.dark on <html>.",
      files: [
        {
          path: "core/namu-core.css",
          type: "registry:file",
          target: "styles/namu-core.css",
        },
      ],
    },
    {
      name: "motion",
      type: "registry:lib",
      title: "Motion presets",
      description:
        "Easing beziers, duration steps, and the spring set (stiffness/damping presets, framer-motion transition shape). House rules: no transition:all, one motion per target.",
      files: [{ path: "registry/namu/lib/motion.ts", type: "registry:lib" }],
    },
    {
      name: "format-krw",
      type: "registry:lib",
      title: "KRW formatting",
      description:
        "formatKRW (precise: ₩12,345,678) and formatKRWCompact (glanceable: 1,234만원 / 1.2억원) — KR fintech number conventions.",
      files: [{ path: "registry/namu/lib/format-krw.ts", type: "registry:lib" }],
    },
    {
      name: "design-rules",
      type: "registry:item",
      title: "namu design rules",
      description:
        "The machine-readable design spec: token semantics, hard rules (market axis, no dark shadows, motion discipline, Korean typography), and the layout idiom. Drop into a project so coding agents follow the system.",
      files: [
        { path: "design.md", type: "registry:file", target: "namu-design.md" },
      ],
    },
    ui(
      "button",
      "Toss-style button: fill/weak/ghost/link × primary/danger/neutral/inverse matrix, heights 32/38/48/56 with per-size radii 8/10/14/16, weight 600, 100ms background press.",
    ),
    ui(
      "badge",
      "Pill badge: 16%-alpha tinted background + 700-tone text (weak) or solid fill; primary/success/warning/danger/neutral tones.",
    ),
    ui(
      "card",
      "Borderless surface card. Light: floating shadow; dark: elevation from the lighter surface. Designed for card-on-wash layouts.",
    ),
    ui(
      "list-row",
      "The Toss list row: 24px gutter, icon + title/description + right value/caption + chevron, inset 12px-radius press highlight, no dividers.",
    ),
    ui(
      "market-delta",
      "KR market-direction chip: up=red, down=blue (independent tokens, never success/destructive), mandatory ▲/▼/± glyph so color is never the only channel, tabular numerals.",
    ),
  ],
};

writeFileSync(
  join(root, "registry.json"),
  JSON.stringify(registry, null, 2) + "\n",
);
console.log(`wrote registry.json (${registry.items.length} items)`);
