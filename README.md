# namu-ui

한국어 우선 디자인 시스템 — a Korean-first design system distributed as a
[shadcn registry](https://ui.shadcn.com/docs/registry).
**Gallery: [aningaaq.github.io/namu-ui](https://aningaaq.github.io/namu-ui/)** ·
vanilla demo: [core-demo](https://aningaaq.github.io/namu-ui/core-demo.html) ·
agents: [llms.txt](https://aningaaq.github.io/namu-ui/llms.txt) Borderless
surfaces, measured tokens, Pretendard typography, and KR market
conventions (up=red, down=blue), built on Base UI + Tailwind CSS v4.

You copy the code; you own it. Components install into your project via
the shadcn CLI and are yours to edit.

## Install

**One-shot foundation** (writes components.json config, full light/dark
tokens, Korean typography defaults, Pretendard loading):

```bash
# GitHub form — pin to a tag
npx shadcn@latest add Aningaaq/namu-ui/namu-base#v0.1.0

# or register the namespace once in components.json:
#   "registries": { "@namu": "https://raw.githubusercontent.com/Aningaaq/namu-ui/v0.1.0/public/r/{name}.json" }
npx shadcn@latest add @namu/namu-base
```

Then import the font css at the **top** of your CSS entry:

```css
@import "../styles/pretendard.css";
```

**Components** (à la carte):

```bash
npx shadcn@latest add @namu/button @namu/list-row @namu/market-delta
```

**Theme only** — restyle an existing shadcn app without swapping
components:

```bash
npx shadcn@latest add @namu/tokens
```

**No React / no Tailwind?** `@namu/core` drops a single framework-free
stylesheet (`styles/namu-core.css`): tokens + Korean typography defaults +
helper classes, with automatic OS dark mode. Link it from any HTML page.

## What's inside

| Item | What it is |
|---|---|
| `namu-base` | One-install foundation (config + tokens + base styles + font) |
| `tokens` | Light/dark CSS variables only |
| `base-styles` | Korean typography element defaults (keep-all, 1.5 line-height, focus floor) |
| `font-pretendard` | Pretendard Variable v1.3.9 loading (CDN dynamic subset, self-host notes inside) |
| `core` | Framework-agnostic single stylesheet |
| 20 components | `button` `text-field` `select` `checkbox` `radio-group` `switch` `tabs` `badge` `card` `list-row` `market-delta` `amount` `separator` `skeleton` `tooltip` `popover` `dialog` `bottom-sheet` `toast` `page-header` |
| `design-rules` | Machine-readable spec (`namu-design.md`) so coding agents follow the system |
| `motion` | Easing/duration/spring presets |
| `format-krw` | ₩12,345,678 and 1,234만원 formatting |

Rules and token semantics: [design.md](design.md). Release checklist:
[GUIDELINES.md](GUIDELINES.md). Reading layer + brand axis (`ink` 잉크와
종이 · `moran` 모란): `@namu/prose`, `@namu/article`, `@namu/brand-*`.

## For LLM agents

This system is built to be consumed by coding agents:

- **MCP**: with the `@namu` namespace in components.json, run
  `npx shadcn@latest mcp init --client claude` — the agent can then
  search/view/install every registry item (descriptions state *when* to
  choose each item, not just what it is).
- **Grounding docs**: [`/llms.txt`](public/llms.txt) indexes
  [`/llms/design.md`](public/llms/design.md) (rules),
  [`/llms/migration.md`](public/llms/migration.md) (translation tables),
  [`/llms/components.md`](public/llms/components.md) (all items) — served
  by the docs app and by raw.githubusercontent at any tag.
- **Migration**: `npx shadcn add @namu/migrate-skill @namu/migration-rules @namu/design-rules`
  installs a Claude Code skill (`.claude/skills/namu-migrate/`) that
  migrates an app screen-by-screen with an audit-ratchet gate
  (`namu-audit.mjs`) and an owner-approved value-mapping ledger.

## Development

```bash
npm install
npm run dev            # gallery + registry host on :3000
npm run gen            # tokens.ts → tokens.css / namu-core.css / registry.json
npm test               # parity + lint + DOM invariants
npm run registry:build # gen + shadcn build → public/r/
npm run test:registry  # fixture install against the dev server
```

Node ≥ 20.9 (`.nvmrc` → 22). All token values originate in
`registry/namu/tokens.ts`; generated artifacts are committed because
installs read them raw at git tags.

## Fonts & licenses

Code: [MIT](LICENSE). [Pretendard](https://github.com/orioncactus/pretendard)
(SIL OFL 1.1) loads via jsDelivr by default — self-hosting instructions
ship inside `font-pretendard` for projects that restrict third-party
hosts. Icons: [lucide](https://lucide.dev) (ISC).
