/**
 * Fixture-install test (`npm run test:registry`) — proves the registry
 * pipeline end-to-end against a real consumer:
 *
 *   1. regenerates + rebuilds the registry (gen + shadcn build)
 *   2. requires the docs dev server on :3000 (serves public/r/)
 *   3. scaffolds a minimal Vite-shaped React app in a temp dir with the
 *      @namu namespace pointed at localhost
 *   4. `shadcn add @namu/namu-base @namu/button @namu/list-row ...`
 *   5. asserts the resulting file tree + merged CSS vars
 *
 * NOT part of `npm test` — it scaffolds, hits the network, and runs
 * npm installs.
 */
import { execSync } from "node:child_process";
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const sh = (cmd: string, cwd = root) =>
  execSync(cmd, { cwd, stdio: "pipe", encoding: "utf8" });

let failures = 0;
const check = (label: string, ok: boolean, detail = "") => {
  console.log(`${ok ? "✔" : "✘"} ${label}${!ok && detail ? ` — ${detail}` : ""}`);
  if (!ok) failures++;
};

// 1. Fresh registry build
sh("npx tsx scripts/build-tokens.ts");
sh("npx tsx scripts/build-core.ts");
sh("npx tsx scripts/build-registry.ts");
sh("npx shadcn@4.13.1 build");

// 2. Registry must be reachable
try {
  const res = sh("curl -fsS http://localhost:3000/r/registry.json");
  JSON.parse(res);
  console.log("✔ registry served on :3000");
} catch {
  console.error(
    "✘ docs dev server not reachable on :3000 — start it first (npm run dev)",
  );
  process.exit(1);
}

// 3. Minimal consumer fixture
const fixture = mkdtempSync(join(tmpdir(), "namu-fixture-"));
console.log(`fixture: ${fixture}`);

writeFileSync(
  join(fixture, "package.json"),
  JSON.stringify(
    {
      name: "namu-fixture",
      private: true,
      type: "module",
      dependencies: {
        react: "19.2.4",
        "react-dom": "19.2.4",
      },
      devDependencies: {
        typescript: "^5",
        vite: "^7",
        tailwindcss: "^4",
        "@tailwindcss/vite": "^4",
      },
    },
    null,
    2,
  ),
);
writeFileSync(
  join(fixture, "tsconfig.json"),
  JSON.stringify(
    {
      compilerOptions: {
        target: "ES2022",
        module: "ESNext",
        moduleResolution: "bundler",
        jsx: "react-jsx",
        strict: true,
        baseUrl: ".",
        paths: { "@/*": ["./src/*"] },
      },
      include: ["src"],
    },
    null,
    2,
  ),
);
mkdirSync(join(fixture, "src"), { recursive: true });
writeFileSync(join(fixture, "src/index.css"), '@import "tailwindcss";\n');
writeFileSync(
  join(fixture, "src/main.tsx"),
  'import "./index.css";\nconsole.log("fixture");\n',
);
writeFileSync(
  join(fixture, "components.json"),
  JSON.stringify(
    {
      $schema: "https://ui.shadcn.com/schema.json",
      style: "base-nova",
      rsc: false,
      tsx: true,
      tailwind: {
        config: "",
        css: "src/index.css",
        baseColor: "neutral",
        cssVariables: true,
        prefix: "",
      },
      iconLibrary: "lucide",
      aliases: {
        components: "@/components",
        utils: "@/lib/utils",
        ui: "@/components/ui",
        lib: "@/lib",
        hooks: "@/hooks",
      },
      registries: {
        "@namu": "http://localhost:3000/r/{name}.json",
      },
    },
    null,
    2,
  ),
);
sh("npm install --silent", fixture);

// 4. Install through the CLI
const addOut = sh(
  "npx shadcn@4.13.1 add @namu/namu-base @namu/button @namu/badge @namu/card @namu/list-row @namu/market-delta @namu/motion @namu/format-krw @namu/text-field @namu/select @namu/dialog @namu/bottom-sheet @namu/toast @namu/tabs @namu/amount @namu/page-header @namu/article @namu/figure @namu/pull-quote @namu/reader-controls @namu/prose @namu/brand-ink @namu/font-maruburi @namu/design-rules @namu/migration-rules @namu/migrate-skill --yes --overwrite",
  fixture,
);
console.log(addOut.split("\n").slice(-6).join("\n"));

// 5. Assertions
const read = (p: string) =>
  existsSync(join(fixture, p)) ? readFileSync(join(fixture, p), "utf8") : null;

for (const f of [
  "src/components/ui/button.tsx",
  "src/components/ui/badge.tsx",
  "src/components/ui/card.tsx",
  "src/components/ui/list-row.tsx",
  "src/components/ui/market-delta.tsx",
  "src/components/ui/text-field.tsx",
  "src/components/ui/select.tsx",
  "src/components/ui/dialog.tsx",
  "src/components/ui/bottom-sheet.tsx",
  "src/components/ui/toast.tsx",
  "src/components/ui/tabs.tsx",
  "src/components/ui/amount.tsx",
  "src/components/ui/page-header.tsx",
  "src/lib/motion.ts",
  "src/lib/format-krw.ts",
]) {
  check(`file ${f}`, read(f) !== null);
}

// amount ships format-krw; page-header ships button (multi-file items)
const amount = read("src/components/ui/amount.tsx") ?? "";
check(
  "amount imports rewritten format-krw",
  amount.includes('from "@/lib/format-krw"'),
  `imports: ${amount.match(/from "[^"]+"/g)?.join(", ")}`,
);

const pretendard =
  read("styles/pretendard.css") ?? read("src/styles/pretendard.css");
check("pretendard.css landed", pretendard !== null);
check(
  "pretendard.css carries the CDN import",
  !!pretendard?.includes("pretendardvariable-dynamic-subset"),
);

const css = read("src/index.css") ?? "";
check("cssVars merged: --market-up", css.includes("--market-up"));
check("cssVars merged: dark block", css.includes("--background: #17171c"));
check(
  "css injection: keep-all base rule",
  css.includes("keep-all"),
  "base css object not injected",
);
check(
  "theme registrations merged (--text-t5)",
  css.includes("--text-t5"),
);

const button = read("src/components/ui/button.tsx") ?? "";
check(
  "button import rewritten to consumer alias",
  button.includes('from "@/lib/utils"'),
  `imports: ${button.match(/from "[^"]+"/g)?.join(", ")}`,
);
check("button kept namu variants", button.includes('"weak"') || button.includes("weak:"));

const pkg = JSON.parse(read("package.json") ?? "{}");
check(
  "@base-ui/react dependency added",
  !!pkg.dependencies?.["@base-ui/react"],
);

// components.json config written by registry:base
const cj = JSON.parse(read("components.json") ?? "{}");
check("components.json style still base-nova", cj.style === "base-nova");

// v0.3 reading + brand layer
for (const f of [
  "src/components/ui/article.tsx",
  "src/components/ui/figure.tsx",
  "src/components/ui/pull-quote.tsx",
  "src/components/ui/reader-controls.tsx",
]) {
  check(`file ${f}`, read(f) !== null);
}
const proseCss = read("styles/namu-prose.css");
check("prose.css landed at project root (~/ target)", proseCss !== null);
check("prose measure present", !!proseCss?.includes("--measure-reading"));
const maruburi = read("styles/maruburi.css");
check("maruburi.css landed with license note", !!maruburi?.includes("License"));
const designRules = read("namu-design.md");
check("design-rules landed at project root", designRules !== null);
check(
  "brand-ink css injected with dark compound",
  css.includes('[data-brand="ink"]') && css.includes('.dark [data-brand="ink"]'),
);

// v0.4 migration tooling (~/-rooted dotfile targets)
const skill = read(".claude/skills/namu-migrate/SKILL.md");
check("migrate-skill landed in .claude/skills/", skill !== null);
check("skill has frontmatter name", !!skill?.includes("name: namu-migrate"));
check(
  "audit script landed alongside the skill",
  read(".claude/skills/namu-migrate/scripts/namu-audit.mjs") !== null,
);
check("migration-rules landed at project root", read("namu-migration.md") !== null);

console.log(
  failures === 0
    ? `\nPASS — registry install verified (fixture kept at ${fixture})`
    : `\nFAIL — ${failures} assertion(s) failed (fixture kept at ${fixture})`,
);
if (failures > 0) process.exit(1);
rmSync(fixture, { recursive: true, force: true });
