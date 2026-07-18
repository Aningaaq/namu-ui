# namu-ui design spec (machine-readable)

Audience: humans AND coding agents building UI with namu-ui. Values live in
`registry/namu/tokens.ts` (single source of truth — everything else is
generated). This file states the *rules*.

## Identity

Korean-first design system. Borderless surfaces, generous 24px gutters,
weight-over-size hierarchy, Pretendard typography, KR market conventions.
Calm, dense, fintech-grade.

## Hard rules (violations are bugs; several are CI-tested)

1. **Components consume semantic tokens only** (`--primary`, `--card`,
   `--market-up`…), never palette primitives, never raw hex.
2. **Market direction is its own axis**: up=red `--market-up`, down=blue
   `--market-down`. NEVER reuse success/destructive for price movement, and
   NEVER color-only — always pair with a ▲/▼/± glyph or explicit sign.
3. **No borders for separation.** Surfaces separate by background level
   (`--background-wash` → `--card` → `--popover`) plus the `--border`
   hairline. 1px outlines on cards/lists are un-namu.
4. **Dark mode has zero shadows.** Elevation in dark = lighter surface.
   The `shadow-s/m/l` utilities already collapse to none — do not add
   `dark:shadow-*` anything.
5. **Motion**: never `transition: all`; one motion per target; 100ms for
   state changes, 200ms for presses; CSS first, springs
   (`lib/motion.ts`) only for choreography.
6. **Numbers**: `tabular-nums` on anything that updates live or aligns in
   columns; proportional figures for standalone hero amounts. KRW via
   `lib/format-krw.ts` — full digits where precision matters, 만/억
   grouping for glanceable sums.
7. **Korean text**: `word-break: keep-all` (scoped :lang(ko)),
   `overflow-wrap: anywhere`, body line-height 1.5, headings 1.35, body
   ≥16px, touch targets ≥44px.
8. **Buttons**: weight 600; the screen's primary CTA is size `xl` (56px),
   usually `display="block"`.
9. Never use `#0064FF` (a corporate logo blue from elsewhere; not a UI
   token). Primary is `#3182f6` / dark `#3485fa`.

## Token map (semantic layer)

- Surfaces: `background`, `background-wash` (page behind cards), `card`,
  `popover` (floats), `overlay` (scrim), `border` (hairline), `press`
  (pressed-row overlay).
- Brand/intent: `primary` (+`-weak`, `-strong`, `-disabled`), `secondary`
  (+`-strong`), `muted`, `accent`, `destructive` (+`-weak`, `-strong`),
  `success` (+`-weak`, `-text`), `warning` (+`-weak`, `-text`),
  `inverse` (near-black button surface), `input`, `input-filled`, `ring`.
- Market: `market-up/down/flat` + `-weak`, `-text`, `-contrast` pairs.
- Type: `text-t1`…`text-t7` utilities (30/26/22/20/17/15/13px with paired
  line-heights). Roles: display=t1, title=t3, heading=t4, body=t5,
  label=t6, caption=t7.
- Radius: `rounded-xs/sm/md/lg/xl/2xl` = 4/8/12/16/20/24. Buttons carry
  per-size radii (8/10/14/16). Nesting: inner 8 < card 16 < sheet 24.
- Shadow: `shadow-s/m/l` — floating layers only.
- Easing: `ease-tds`, `ease-out-tds`, `ease-expo`, `ease-back`,
  `ease-standard`.

## Component quick reference

- `Button`: `variant` fill|weak|ghost|link × `tone`
  primary|danger|neutral|inverse × `size` sm|md|lg|xl|icon|icon-sm ×
  `display` inline|block|full.
- `Badge`: `variant` weak|fill × `tone`
  primary|success|warning|danger|neutral × `size` sm|md|lg.
- `Card` (+Header/Title/Description/Content/Footer): borderless surface,
  24px padding.
- `ListRow`: `icon`, `title`, `description`, `value`, `valueCaption`,
  `chevron`, `static`. Rows never draw dividers.
- `MarketDelta`: `value` (signed), `format` percent|raw, `variant`
  text|chip, `direction` override for flat bands. Emits glyph + aria-label
  automatically.

## Layout idiom

Page = `bg-background-wash`; content sections = `Card`s; lists =
full-bleed `ListRow`s inside a Card (`bleed`); screen gutter 24px
(`px-6`); bottom CTA = `Button size="xl" display="block"`.

## Axes (mode × brand × reading)

Capabilities are AXES on one token source, never parallel systems:
- **Mode**: `.dark` on `<html>` (next-themes class strategy).
- **Brand**: `data-brand="ink"|"moran"` on `<html>` or any subtree.
  Brands re-point ONLY semantic slots + `--font-heading` +
  `--tracking-heading` — never `market-*`, never shadows, never
  Pretendard-as-UI-text. The unnamed default is the measured base.
  - `ink` 잉크와 종이: warm paper, MaruBuri serif display, ink links —
    the editorial voice.
  - `moran` 모란: violet accent (#a234c7/#ae3dd1), tightened display
    tracking — the product voice.
- **Reading**: `.prose` container (+`-serif/-loose/-wide/-book`),
  reader size via `data-reading-scale="-1|0|1|2"` (16/18/20/22px).

## Reading rules (long-form Korean)

1. Measure is **620px** (`--measure-reading`) ≈ 34 Hangul chars at 18px.
   NEVER use Latin `ch` units for Korean measure — `ch` tracks digit
   width. Wide/media-heavy pieces may use 720px (`--measure-wide`).
2. Body **18px / 1.8 leading** (KRDS/KLREQ floor is 1.5–1.6; long-form
   Korean wants 1.8–2.0). UI surfaces keep the 1.5 register — do not mix.
3. Paragraphs separate by **space, not indent** (`.prose-book` opts into
   the print convention).
4. No italics — Hangul emphasizes by weight, size, and structure
   (PullQuote registers: display/rule/boxed).
5. `keep-all` stays scoped to the prose container; long URLs survive via
   `overflow-wrap: anywhere`.
6. Links underline with `text-underline-offset: 2px` (clears Hangul
   받침). Footnote `sup` links are bare by design.
7. Serif (`--font-serif`, MaruBuri-led) is opt-in via `.prose-serif` or
   the ink brand's display face — UI text is always Pretendard.
8. Components: `Article` (shell) / `Prose` (bare) / `Figure` /
   `PullQuote` / `ReaderControls`.

## Brand rules

Brands are deltas in `tokens.ts` emitted as fully-resolved
`[data-brand]` blocks with per-brand light/dark slot parity (CI-tested).
Adding a brand = one `BrandDelta` entry + `npm run gen`. A brand may
NEVER re-point: `market-*`, `shadow-*`, the KR typography defaults, or
the touch-target floors.
