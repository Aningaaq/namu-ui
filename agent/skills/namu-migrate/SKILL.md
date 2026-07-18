---
name: namu-migrate
description: Migrate an existing product's UI onto the namu-ui design system, screen by screen — audit, map values to tokens via the translation rules, transform markup/styles with zero behavior change, and gate each screen mechanically and visually. Use when asked to adopt namu-ui, restyle an app with namu tokens, or continue a namu migration.
---

# namu-migrate

Migrate ONE screen per invocation unless told otherwise. The translation
dictionary is `namu-migration.md` at the project root (install it via
`npx shadcn add @namu/migration-rules` if missing); system rules are in
`namu-design.md`.

## Bootstrap (only if this app has never been migrated)

1. Determine the consumer path (see MIGRATION §0): React+Tailwind →
   `npx shadcn add @namu/namu-base`; no React → vendor
   `namu-core.css` (or `-selfhost` when third-party hosts are banned)
   and link it. Install `@namu/design-rules @namu/migration-rules`.
2. Run the audit to create the debt baseline:
   `node .claude/skills/namu-migrate/scripts/namu-audit.mjs --dir <srcdir> --mode <react|core> --update-baseline`
   Commit `namu-audit.baseline.json`.
3. Create `namu-mapping.md` (the app-specific value ledger) with the
   header row: `| raw value | token | where seen | status |`.
4. Inventory screens (routes/pages), rank smallest → largest, record the
   list at the top of `namu-mapping.md`. STOP and show the owner the
   plan before transforming anything.

## Per-screen loop

1. **Before**: screenshot the screen light+dark at 375px and 1280px
   (browser tooling). Save under `namu-migration-shots/<screen>/before-*`.
2. **Map**: list every raw color/radius/shadow/font in the screen's
   code. Translate each via MIGRATION §1-2. Unknown values: append to
   `namu-mapping.md` as `status: proposed` and ASK the owner to approve
   before using them — approved mappings are mechanical forever after.
3. **Transform**: markup, classNames, and styles ONLY — zero behavior
   change (no logic edits, no new dependencies, no restructured state).
   React path: swap bespoke elements for namu components. Core path:
   replace inline styles/ad-hoc CSS with namu vars and helper classes.
   Respect MIGRATION §3 (delete borders; market axis with glyphs; no
   dark shadows; `lang="ko"`; host invariants outrank namu).
4. **Mechanical gate**: `node .claude/skills/namu-migrate/scripts/namu-audit.mjs
   --dir <srcdir> --mode <react|core>` must pass (ratchet), plus the
   app's own typecheck and test suite.
5. **Visual gate**: after-screenshots, same matrix; compare side by
   side. Walk the relevant `GUIDELINES.md`-style checks: no 1px card
   borders, press states color-only, focus rings visible, tabular
   numerals on aligned figures, dark parity (no shadows, ladder
   elevation), keep-all wrapping.
6. **Commit** the single screen with before/after images referenced in
   the message. Never batch screens into one commit.

## Refusals

- A mapping that changes MEANING (e.g. success-green on a price rise →
  market-up red) alters what users see: apply it, but call it out
  explicitly in the commit message.
- If migration requires a behavior change, STOP and report instead.
- Never introduce namu components on the core-CSS path.
