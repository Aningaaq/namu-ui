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
import {
  brandBlocks,
  brands,
  runtimeVars,
  themeRegistrations,
} from "../registry/namu/tokens";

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
        "The machine-readable design spec: token semantics, hard rules (market axis, no dark shadows, motion discipline, Korean typography), the reading register, the brand axis, and the layout idiom. Drop into a project so coding agents follow the system.",
      files: [
        { path: "design.md", type: "registry:file", target: "~/namu-design.md" },
      ],
    },
    {
      name: "prose",
      type: "registry:item",
      title: "namu reading register",
      description:
        "Korean long-form prose CSS (.prose): 620px Hangul measure, 18px/1.8 body, keep-all, paragraph-spaced rhythm, reader-size steps via data-reading-scale, serif/loose/wide/book variants, not-prose escape. Field-measured KR editorial values. Import it into your CSS entry with layer(components) so utilities keep winning: @import \"../styles/namu-prose.css\" layer(components);",
      files: [
        {
          path: "registry/namu/styles/prose.css",
          type: "registry:file",
          target: "~/styles/namu-prose.css",
        },
      ],
      docs: 'Import with a layer so utilities win: @import "../styles/namu-prose.css" layer(components); Requires the namu tokens (namu-base or tokens item).',
    },
    ...Object.entries(brands).map(([name, delta]) => {
      const all = brandBlocks();
      const css: Record<string, Record<string, string>> = {};
      for (const [sel, vars] of Object.entries(all)) {
        if (sel.includes(`"${name}"`)) css[sel] = vars;
      }
      return {
        name: `brand-${name}`,
        type: "registry:item",
        title: `namu brand: ${name}`,
        description: `Brand identity delta, injected as [data-brand="${name}"] CSS (apply on <html> or any subtree; dark-mode compounds included with full slot parity). ${delta.note} Non-negotiables (market axis, dark-elevation, Pretendard UI text) are untouched.`,
        css,
      };
    }),
    {
      name: "migration-rules",
      type: "registry:item",
      title: "namu migration rules",
      description:
        "The migration translation dictionary: raw value → token tables (colors by ROLE, radii, shadows, motion, typography), pattern → component tables (modal→Dialog, price chip→MarketDelta, article→prose...), consumer-path decision (components vs core CSS), and the structural rules migrations trip on. Pair with the namu-migrate skill.",
      files: [
        {
          path: "MIGRATION.md",
          type: "registry:file",
          target: "~/namu-migration.md",
        },
      ],
    },
    {
      name: "migrate-skill",
      type: "registry:item",
      title: "namu-migrate agent skill",
      description:
        "Claude Code skill that migrates a product onto namu-ui screen by screen: bootstrap (path choice, audit baseline, mapping ledger, screen inventory), then per screen — before-screenshots, value mapping with owner-approved ledger, zero-behavior-change transform, audit-ratchet + test gate, visual gate, one commit per screen. Includes the zero-dep namu-audit.mjs gate.",
      files: [
        {
          path: "agent/skills/namu-migrate/SKILL.md",
          type: "registry:file",
          target: "~/.claude/skills/namu-migrate/SKILL.md",
        },
        {
          path: "agent/namu-audit.mjs",
          type: "registry:file",
          target: "~/.claude/skills/namu-migrate/scripts/namu-audit.mjs",
        },
      ],
      registryDependencies: [],
      docs: "Also install @namu/migration-rules and @namu/design-rules — the skill reads both from the project root.",
    },
    {
      name: "font-maruburi",
      type: "registry:item",
      title: "MaruBuri serif font",
      description:
        "MaruBuri (마루 부리) @font-face set for the editorial serif voice (--font-serif, ink brand display). Naver free license: commercial use OK, redistribution OK, standalone resale prohibited (verified 2026-07-18, sources in-file). Loads from Naver's official host; self-host instructions inside.",
      files: [
        {
          path: "registry/namu/styles/fonts-maruburi.css",
          type: "registry:file",
          target: "~/styles/maruburi.css",
        },
      ],
      docs: "Import at the top of your CSS entry alongside pretendard.css.",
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
    ui(
      "text-field",
      "Filled text input (borderless): Input (bare, bg-input-filled, rounded 14px, soft blue focus ring, aria-invalid destructive states) and TextField (labeled composite with label/helper/error/required and full a11y wiring).",
    ),
    ui(
      "select",
      "Dropdown select on Base UI: filled-input trigger (h-12, no border, chevron), borderless popover list with press-highlight items and check indicator, no dividers. Pass `items` (Record<value,label>) so the trigger renders labels.",
    ),
    ui(
      "checkbox",
      "Checkbox: hairline inset-shadow box that fills primary with a white check; shape square (default) or circle (Korean agreement-list look); 44px touch target, 200ms morph.",
    ),
    ui(
      "radio-group",
      "RadioGroup + RadioGroupItem: hairline circle whose ring collapses inward to a 6px primary band around a white center dot; 44px touch target.",
    ),
    ui(
      "switch",
      "Switch: 48×28 track, secondary-strong → primary, white thumb sliding via transform only (one motion per target); 44px hit area via padding.",
    ),
    ui(
      "tabs",
      "Tabs with two list variants: underline (hairline base, 2px currentColor active bar) for page sections, segmented (grey track, floating active pill) for period/scope filters.",
    ),
    ui(
      "tooltip",
      "Tooltip on an inverse (near-black) bubble, 6px radius, t7 text, 150ms fade-slide. Trigger is an unstyled passthrough — style via render={<Button/>}.",
    ),
    ui(
      "popover",
      "Popover: borderless floating card (popover surface, 20px radius, floating shadow that disappears in dark), title/description slots, 200ms scale-fade.",
    ),
    ui(
      "dialog",
      "Centered confirm dialog: 24px-radius popover surface, no border/shadow, scrim overlay, Toss double-CTA footer grid (lone child spans full), no corner X — close via footer buttons.",
    ),
    ui(
      "bottom-sheet",
      "Bottom sheet on the dialog primitive: rounded-top 20px, safe-area padding, grabber pill, 34px CTA gap footer, 300ms slide-up. The Toss mobile decision surface.",
    ),
    ui(
      "toast",
      "Transient glass toast (measured Toss glass: rgba(25,31,40,.54) + 10px blur), bottom-centered, swipe-to-dismiss, useToastManager hook fires from anywhere under ToastProvider.",
    ),
    ui(
      "amount",
      "Hero KRW display: sizes t5–t1, symbol/suffix/bare styles, compact 만/억 grouping, optional live tabular numerals. Ships with the format-krw lib.",
      {
        files: [
          { path: "registry/namu/ui/amount.tsx", type: "registry:ui" },
          { path: "registry/namu/lib/format-krw.ts", type: "registry:lib" },
        ],
      },
    ),
    ui(
      "skeleton",
      "Pulsing loading placeholder on the secondary surface; match the replaced slot's radius via className.",
    ),
    ui(
      "separator",
      "Separator: hairline (1px border color) or band (8px wash strip — the full-bleed section divider). Use sparingly; whitespace separates first.",
    ),
    ui(
      "page-header",
      "PageHeader ('Top' pattern): sticky 60px blurred bar with back chevron + trailing action, or in-flow large title with description. Ships with the button dependency inlined.",
      {
        files: [
          { path: "registry/namu/ui/page-header.tsx", type: "registry:ui" },
          { path: "registry/namu/ui/button.tsx", type: "registry:ui" },
        ],
      },
    ),
    ui(
      "article",
      "Article reading shell + bare Prose wrapper: measured Korean reading register (620px measure, 18px/1.8), editorial header (title/lead/byline/date), serif/wide/loose options, data-reading-scale plumbing. Requires the prose item's CSS.",
      { registryDependencies: [], files: [{ path: "registry/namu/ui/article.tsx", type: "registry:ui" }] },
    ),
    ui(
      "figure",
      "Editorial figure: media + centered muted caption, optional outset (breathe past the measure) or full-bleed. Works inside .prose or standalone.",
    ),
    ui(
      "pull-quote",
      "Korean pull quote in the three editorial registers: display (centered, brand display face), rule (strong left rule), boxed (quiet panel). No italics — Hangul emphasizes by structure, not slant.",
    ),
    ui(
      "reader-controls",
      "가⁻/가⁺ reader font-size stepper: writes data-reading-scale on <html> (16/18/20/22px prose body), persists to localStorage. Client component.",
    ),
  ],
};

writeFileSync(
  join(root, "registry.json"),
  JSON.stringify(registry, null, 2) + "\n",
);
console.log(`wrote registry.json (${registry.items.length} items)`);
