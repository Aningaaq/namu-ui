# Review gate — falsifiable polish checklist

Run through this before tagging a release or merging a new component.
Every item is yes/no; "mostly" is a no.

## Tokens & theming

- [ ] The change introduces NO raw hex/rgb in component files (tokens only).
- [ ] Light and dark verified side by side; dark uses no shadows anywhere.
- [ ] `npm test` green (parity, lints, DOM invariants); `npm run gen`
      output committed (test fails otherwise).

## Look

- [ ] Cards/lists have no 1px borders; separation reads from surface
      levels alone.
- [ ] Radii come from the discrete scale (4/8/12/16/20/24 or per-size
      button radii) — no ad-hoc values.
- [ ] Type hierarchy under 22px is expressed by weight, not size.
- [ ] Korean copy wraps at eojeol boundaries (keep-all working); no
      mid-word breaks in headings; long English/URLs don't overflow.

## Interaction

- [ ] Press states shift background only (100–200ms); nothing moves,
      scales, or uses `transition: all`.
- [ ] Every interactive element shows a visible :focus-visible ring.
- [ ] Touch targets ≥44×44px.
- [ ] Disabled states use dedicated colors (fill primary) or opacity —
      and remain readable.

## Finance surfaces

- [ ] Price/delta figures use tabular-nums; direction always carries a
      glyph/sign in addition to color.
- [ ] market-up/down used for movement; success/destructive never are.
- [ ] KRW amounts: full digits where money moves, 만/억 where glanced.

## Registry

- [ ] `shadcn registry validate` passes; `npm run test:registry` passes
      against the dev server.
- [ ] New items have LLM-comprehensible descriptions (an agent reading
      only the description should pick the right item).
- [ ] Generated payloads (`public/r/`, `core/`, `registry.json`,
      `tokens.css`) committed.
