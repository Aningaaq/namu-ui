/**
 * Generates the LLM-consumable doc mirrors (run AFTER build-registry —
 * components.md derives from registry.json):
 *
 *   public/llms.txt           — index (llmstxt.org convention)
 *   public/llms/design.md     — the design spec (mirror of design.md)
 *   public/llms/migration.md  — migration rules (mirror of MIGRATION.md)
 *   public/llms/components.md — every registry item, from its metadata
 *
 * Served by the docs app AND by raw.githubusercontent at tags, so agents
 * can ground themselves without scraping the gallery.
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (p: string) => readFileSync(join(root, p), "utf8");

const registry = JSON.parse(read("registry.json"));

const components = `# namu-ui registry items

Generated from registry.json — one entry per installable item. Install
with \`npx shadcn add @namu/<name>\` (namespace) or
\`npx shadcn add Aningaaq/namu-ui/<name>#<tag>\` (GitHub form).

${registry.items
  .map(
    (i: { name: string; type: string; description?: string; docs?: string }) =>
      `## ${i.name} (${i.type})\n\n${i.description ?? ""}${i.docs ? `\n\nInstall note: ${i.docs}` : ""}`,
  )
  .join("\n\n")}
`;

const index = `# namu-ui

> Korean-first design system distributed as a shadcn registry. Borderless
> surfaces, measured tokens, Pretendard typography, KR market-direction
> colors (up=red, down=blue), a long-form Korean reading register, and a
> brand axis (ink/moran). You copy the code; you own it.

## Docs

- [Design rules](/llms/design.md): token semantics, hard rules, axes, reading register, brand rules
- [Migration rules](/llms/migration.md): value→token and pattern→component translation tables for migrating existing products
- [Registry items](/llms/components.md): every installable item with its description

## Tooling

- MCP: run \`npx shadcn@latest mcp init --client claude\` in a consumer project with the @namu registry configured in components.json
- Migration skill: \`npx shadcn add @namu/migrate-skill\` installs the namu-migrate skill into .claude/skills/
- Audit gate: ships with the skill (namu-audit.mjs, baseline ratchet)
`;

mkdirSync(join(root, "public/llms"), { recursive: true });
writeFileSync(join(root, "public/llms.txt"), index);
writeFileSync(join(root, "public/llms/design.md"), read("design.md"));
writeFileSync(join(root, "public/llms/migration.md"), read("MIGRATION.md"));
writeFileSync(join(root, "public/llms/components.md"), components);
console.log("wrote public/llms.txt + public/llms/*.md");
