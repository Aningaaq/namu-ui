# namu-ui migration rules (agent playbook)

You are migrating an existing product onto namu-ui. This file is the
translation dictionary; the per-screen procedure lives in the
`namu-migrate` skill. Read `namu-design.md` first for the system's rules.

## 0. Pick the consumer path

| Situation | Path |
|---|---|
| React + Tailwind v4 | **Components**: install `namu-base`, then swap bespoke UI for registry components |
| React + Tailwind v3 / other CSS | Tokens first (`tokens` item), components as pages get touched |
| No React (vanilla / server-rendered / Astro static) | **Core CSS**: link `namu-core.css` (or `namu-core-selfhost.css` when third-party hosts are forbidden), use CSS vars + helper classes + `.prose` |

Never mix paths on one surface. On the core path you restyle markup; you
do NOT introduce React.

## 1. Value → token translation

Colors (nearest-token wins; when ambiguous prefer the SEMANTIC meaning,
not the hex distance):

| Found in product | Becomes | Note |
|---|---|---|
| `#3182f6`, `#1b64da`, brand blues | `var(--primary)` / `--link` | |
| `#0064ff` | `var(--primary)` | corporate blue is banned in namu |
| Red on prices/deltas/상승 | `var(--market-up)` family | NEVER `--destructive` |
| Blue on prices/deltas/하락 | `var(--market-down)` family | NEVER `--primary` |
| Red on errors/삭제/연체 | `var(--destructive)` family | |
| Green on success/완료/입금 | `var(--success)` | NEVER for price direction |
| `#f2f4f6`-ish light grey fills | `--secondary` (controls) / `--muted` (passive) / `--background-wash` (page behind cards) | pick by ROLE |
| `#e5e8eb`-ish 1px lines | usually DELETE (see §3); else `--border` |
| Grey text ~#8b95a1 | `--muted-foreground` |
| Grey text ~#4e5968 | `--secondary-foreground` |
| Near-black text | `--foreground` (UI) / `--prose-body` (long-form) |
| White surfaces | `--background` / `--card` / `--popover` by elevation role |
| `rgba()` scrims | `--overlay` |
| Pressed/hover grey washes | `--press` |

Radii: ad-hoc values snap to the discrete scale 4/8/12/16/20/24
(`rounded-xs/sm/md/lg/xl/2xl`); buttons use their size's radius
(8/10/14/16 for h-32/38/48/56). Shadows: any card/list shadow →
`shadow-s`; floats → `shadow-m/l`; delete all dark-mode shadows.
Motion: `transition: all` → transition the specific property, 100ms
state / 200ms press, `ease-out-tds`.

Typography: body <16px → raise to 16px floor; font stacks → Pretendard
(`--font-sans`); long-form body → `.prose` (18/1.8, 620px measure);
aligned/live digits → `tabular-nums`; KRW → `formatKRW` /
`formatKRWCompact` conventions (₩12,345,678 precise · 1,234만원
glanceable).

## 2. Pattern → component translation

| Found in product | Becomes |
|---|---|
| Bespoke modal / confirm popup | `Dialog` (+ double-CTA `DialogFooter`) |
| Bottom drawer / action sheet | `BottomSheet` |
| Settings/menu/account row (label + value + chevron) | `ListRow` |
| Price/percent chip or colored delta text | `MarketDelta` |
| Hero money figure | `Amount` |
| Snackbar / brief status message | `Toast` (`useToastManager`) |
| Text input with its own border styling | `Input` / `TextField` (filled, borderless) |
| Custom dropdown | `Select` (pass `items` so the trigger shows labels) |
| Tab bar (page sections) | `Tabs` variant `underline` |
| Period/scope filter pills | `Tabs` variant `segmented` |
| Status pill / count chip | `Badge` |
| Section container with border | `Card` (borderless — see §3) |
| Sticky top bar with back button | `PageHeader` |
| Loading grey blocks | `Skeleton` |
| Article/blog/docs body | `Article` or `Prose` (+ `Figure`, `PullQuote`) |
| Grey divider line | usually DELETE; else `Separator` (`band` for section breaks) |

Core-CSS path equivalents: `.surface-card`, `.hairline`, `.text-t*`,
`.tabular-nums`, `.prose`, and raw vars for everything else.

## 3. Structural rules that migrations trip on

1. **Delete borders, don't recolor them.** 1px card/list borders become
   surface-level separation (`bg-background-wash` page + `--card`
   sections). Keep hairlines only inside data tables.
2. **The market axis is sacred.** Any color that encodes price direction
   maps to `--market-*` and MUST keep a non-color channel (▲/▼/± or
   explicit sign). up=red, down=blue, always.
3. **Dark mode = lighter surfaces, zero shadows.** Delete `dark:` shadow
   styling; elevation comes from the ladder.
4. **Zero behavior change.** A migration diff touches markup, classes,
   and styles only. If you need to alter logic to migrate, stop and
   surface it.
5. **Unknown values go to the ledger.** Anything this file doesn't map
   gets a PROPOSED mapping appended to the app's `namu-mapping.md`
   (`| raw | proposed token | where seen | status: proposed |`).
   A human approves once; after that the mapping is mechanical.
6. Set `lang="ko"` on Korean pages — keep-all is scoped to `:lang(ko)`.
7. Host invariants outrank namu aesthetics. If the product documents its
   own hard rules (labeling, alert semantics, attribution), those win —
   note the conflict, don't "fix" it.

## 4. Per-screen order

Smallest screen first. For each: before-screenshots (light+dark ×
375/1280) → map → transform → `namu-audit` ratchet + typecheck + app
tests → after-screenshots + GUIDELINES checklist → commit with
before/after. One screen per commit.
