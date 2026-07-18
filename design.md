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
