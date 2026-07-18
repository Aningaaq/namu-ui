# namu-ui registry items

Generated from registry.json — one entry per installable item. Install
with `npx shadcn add @namu/<name>` (namespace) or
`npx shadcn add Aningaaq/namu-ui/<name>#<tag>` (GitHub form).

## namu-base (registry:base)

namu-ui: Korean-first design system. Borderless surfaces, measured tokens, Pretendard typography, KR market-direction colors (up=red, down=blue). One-install foundation: components.json config, full light/dark token set, Korean typography defaults (keep-all, line-height 1.5, tabular numerals), Pretendard font loading.

Install note: Import styles/pretendard.css at the TOP of your CSS entry (@import must precede other rules): @import "../styles/pretendard.css";

## tokens (registry:theme)

Theme-only adoption: the full namu-ui light/dark CSS variable set (surfaces, intents, KR market axis, type scale, radii, shadows, easings) for an existing shadcn app. No components, no config changes.

## base-styles (registry:item)

Korean typography element defaults as CSS injection: word-break keep-all scoped to :lang(ko), overflow-wrap anywhere, 1.5 body line-height, focus-visible floor, .tabular-nums.

## font-pretendard (registry:item)

Pretendard Variable v1.3.9 (SIL OFL) via CDN dynamic subset — unicode-range slices keep Hangul payloads small. File includes self-hosting instructions for egress-restricted projects.

Install note: Import styles/pretendard.css at the TOP of your CSS entry: @import "../styles/pretendard.css";

## core (registry:item)

Framework-agnostic bundle for projects WITHOUT Tailwind or React: tokens + Korean typography defaults + helper classes in one stylesheet. Auto dark mode via prefers-color-scheme; force with .light/.dark on <html>.

## motion (registry:lib)

Easing beziers, duration steps, and the spring set (stiffness/damping presets, framer-motion transition shape). House rules: no transition:all, one motion per target.

## format-krw (registry:lib)

formatKRW (precise: ₩12,345,678) and formatKRWCompact (glanceable: 1,234만원 / 1.2억원) — KR fintech number conventions.

## design-rules (registry:item)

The machine-readable design spec: token semantics, hard rules (market axis, no dark shadows, motion discipline, Korean typography), the reading register, the brand axis, and the layout idiom. Drop into a project so coding agents follow the system.

## prose (registry:item)

Korean long-form prose CSS (.prose): 620px Hangul measure, 18px/1.8 body, keep-all, paragraph-spaced rhythm, reader-size steps via data-reading-scale, serif/loose/wide/book variants, not-prose escape. Field-measured KR editorial values. Import it into your CSS entry with layer(components) so utilities keep winning: @import "../styles/namu-prose.css" layer(components);

Install note: Import with a layer so utilities win: @import "../styles/namu-prose.css" layer(components); Requires the namu tokens (namu-base or tokens item).

## brand-ink (registry:item)

Brand identity delta, injected as [data-brand="ink"] CSS (apply on <html> or any subtree; dark-mode compounds included with full slot parity). Editorial voice: warm paper, MaruBuri display, ink links. Functional blue survives on controls. Non-negotiables (market axis, dark-elevation, Pretendard UI text) are untouched.

## brand-moran (registry:item)

Brand identity delta, injected as [data-brand="moran"] CSS (apply on <html> or any subtree; dark-mode compounds included with full slot parity). Product voice: violet accent, tightened display tracking. No new font. Non-negotiables (market axis, dark-elevation, Pretendard UI text) are untouched.

## migration-rules (registry:item)

The migration translation dictionary: raw value → token tables (colors by ROLE, radii, shadows, motion, typography), pattern → component tables (modal→Dialog, price chip→MarketDelta, article→prose...), consumer-path decision (components vs core CSS), and the structural rules migrations trip on. Pair with the namu-migrate skill.

## migrate-skill (registry:item)

Claude Code skill that migrates a product onto namu-ui screen by screen: bootstrap (path choice, audit baseline, mapping ledger, screen inventory), then per screen — before-screenshots, value mapping with owner-approved ledger, zero-behavior-change transform, audit-ratchet + test gate, visual gate, one commit per screen. Includes the zero-dep namu-audit.mjs gate.

Install note: Also install @namu/migration-rules and @namu/design-rules — the skill reads both from the project root.

## font-maruburi (registry:item)

MaruBuri (마루 부리) @font-face set for the editorial serif voice (--font-serif, ink brand display). Naver free license: commercial use OK, redistribution OK, standalone resale prohibited (verified 2026-07-18, sources in-file). Loads from Naver's official host; self-host instructions inside.

Install note: Import at the top of your CSS entry alongside pretendard.css.

## button (registry:ui)

Toss-style button: fill/weak/ghost/link × primary/danger/neutral/inverse matrix, heights 32/38/48/56 with per-size radii 8/10/14/16, weight 600, 100ms background press.

## badge (registry:ui)

Pill badge: 16%-alpha tinted background + 700-tone text (weak) or solid fill; primary/success/warning/danger/neutral tones.

## card (registry:ui)

Borderless surface card. Light: floating shadow; dark: elevation from the lighter surface. Designed for card-on-wash layouts.

## list-row (registry:ui)

The Toss list row: 24px gutter, icon + title/description + right value/caption + chevron, inset 12px-radius press highlight, no dividers.

## market-delta (registry:ui)

KR market-direction chip: up=red, down=blue (independent tokens, never success/destructive), mandatory ▲/▼/± glyph so color is never the only channel, tabular numerals.

## text-field (registry:ui)

Filled text input (borderless): Input (bare, bg-input-filled, rounded 14px, soft blue focus ring, aria-invalid destructive states) and TextField (labeled composite with label/helper/error/required and full a11y wiring).

## select (registry:ui)

Dropdown select on Base UI: filled-input trigger (h-12, no border, chevron), borderless popover list with press-highlight items and check indicator, no dividers. Pass `items` (Record<value,label>) so the trigger renders labels.

## checkbox (registry:ui)

Checkbox: hairline inset-shadow box that fills primary with a white check; shape square (default) or circle (Korean agreement-list look); 44px touch target, 200ms morph.

## radio-group (registry:ui)

RadioGroup + RadioGroupItem: hairline circle whose ring collapses inward to a 6px primary band around a white center dot; 44px touch target.

## switch (registry:ui)

Switch: 48×28 track, secondary-strong → primary, white thumb sliding via transform only (one motion per target); 44px hit area via padding.

## tabs (registry:ui)

Tabs with two list variants: underline (hairline base, 2px currentColor active bar) for page sections, segmented (grey track, floating active pill) for period/scope filters.

## tooltip (registry:ui)

Tooltip on an inverse (near-black) bubble, 6px radius, t7 text, 150ms fade-slide. Trigger is an unstyled passthrough — style via render={<Button/>}.

## popover (registry:ui)

Popover: borderless floating card (popover surface, 20px radius, floating shadow that disappears in dark), title/description slots, 200ms scale-fade.

## dialog (registry:ui)

Centered confirm dialog: 24px-radius popover surface, no border/shadow, scrim overlay, Toss double-CTA footer grid (lone child spans full), no corner X — close via footer buttons.

## bottom-sheet (registry:ui)

Bottom sheet on the dialog primitive: rounded-top 20px, safe-area padding, grabber pill, 34px CTA gap footer, 300ms slide-up. The Toss mobile decision surface.

## toast (registry:ui)

Transient glass toast (measured Toss glass: rgba(25,31,40,.54) + 10px blur), bottom-centered, swipe-to-dismiss, useToastManager hook fires from anywhere under ToastProvider.

## amount (registry:ui)

Hero KRW display: sizes t5–t1, symbol/suffix/bare styles, compact 만/억 grouping, optional live tabular numerals. Ships with the format-krw lib.

## skeleton (registry:ui)

Pulsing loading placeholder on the secondary surface; match the replaced slot's radius via className.

## separator (registry:ui)

Separator: hairline (1px border color) or band (8px wash strip — the full-bleed section divider). Use sparingly; whitespace separates first.

## page-header (registry:ui)

PageHeader ('Top' pattern): sticky 60px blurred bar with back chevron + trailing action, or in-flow large title with description. Ships with the button dependency inlined.

## article (registry:ui)

Article reading shell + bare Prose wrapper: measured Korean reading register (620px measure, 18px/1.8), editorial header (title/lead/byline/date), serif/wide/loose options, data-reading-scale plumbing. Requires the prose item's CSS.

## figure (registry:ui)

Editorial figure: media + centered muted caption, optional outset (breathe past the measure) or full-bleed. Works inside .prose or standalone.

## pull-quote (registry:ui)

Korean pull quote in the three editorial registers: display (centered, brand display face), rule (strong left rule), boxed (quiet panel). No italics — Hangul emphasizes by structure, not slant.

## reader-controls (registry:ui)

가⁻/가⁺ reader font-size stepper: writes data-reading-scale on <html> (16/18/20/22px prose body), persists to localStorage. Client component.
