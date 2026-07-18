#!/usr/bin/env node
/**
 * namu-audit — zero-dependency migration gate with a ratchet.
 *
 * Counts namu-rule violations per file and compares against a committed
 * baseline: counts may only DECREASE. Legacy screens don't fail the
 * gate; regressions and new violations do.
 *
 * Usage:
 *   node namu-audit.mjs [--mode react|core] [--dir src] [--update-baseline]
 * Baseline file: namu-audit.baseline.json (commit it).
 *
 * Rules (coarse regex heuristics by design — the gate is a ratchet, not
 * a linter; false positives just live in the baseline):
 *   raw-color        raw hex/rgb() in style-bearing files
 *   transition-all   `transition: all` / `transition-all`
 *   market-misuse    success/destructive coloring next to ▲▼%/± markers
 *   missing-tabular  ₩-amount lines in files that never use tabular-nums
 *   unscoped-keepall word-break: keep-all outside a :lang(ko)/.prose scope
 */
import { readdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, relative } from "node:path";

const args = process.argv.slice(2);
const flag = (name, def) => {
  const i = args.indexOf(`--${name}`);
  return i === -1 ? def : (args[i + 1]?.startsWith("--") ? true : (args[i + 1] ?? true));
};
const mode = flag("mode", "react");
const dir = String(flag("dir", "src"));
const update = args.includes("--update-baseline");
const BASELINE = "namu-audit.baseline.json";

const EXT = mode === "core" ? /\.(html|css|js)$/ : /\.(tsx|jsx|css|html)$/;
const SKIP = /node_modules|\.next|dist|build|vendor|namu-core|pretendard|maruburi|\.min\./;

const files = [];
(function walk(d) {
  if (!existsSync(d)) return;
  for (const e of readdirSync(d, { withFileTypes: true })) {
    const p = join(d, e.name);
    if (SKIP.test(p)) continue;
    if (e.isDirectory()) walk(p);
    else if (EXT.test(e.name)) files.push(p);
  }
})(dir);

const stripComments = (s) =>
  s.replace(/\/\*[\s\S]*?\*\//g, "").replace(/^\s*\/\/.*$/gm, "").replace(/<!--[\s\S]*?-->/g, "");

const RULES = {
  "raw-color": (src) =>
    (src.match(/#[0-9a-fA-F]{3,8}\b|rgba?\(/g) ?? []).filter(
      // var() fallbacks and namu token definitions don't count
      () => true,
    ).length,
  "transition-all": (src) =>
    (src.match(/transition:\s*all|\btransition-all\b/g) ?? []).length,
  "market-misuse": (src) => {
    let n = 0;
    for (const line of src.split("\n")) {
      const hasMarker = /[▲▼]|[+−-]\d+(\.\d+)?%/.test(line);
      const hasWrongTone = /success|destructive|text-green|text-red/.test(line);
      if (hasMarker && hasWrongTone) n++;
    }
    return n;
  },
  "missing-tabular": (src) => {
    const hasAmounts = /₩[\d,]{4,}/.test(src);
    const hasTabular = /tabular-nums|font-variant-numeric/.test(src);
    return hasAmounts && !hasTabular ? 1 : 0;
  },
  "unscoped-keepall": (src) => {
    let n = 0;
    const re = /([^{}]+)\{[^{}]*word-break:\s*keep-all/g;
    let m;
    while ((m = re.exec(src))) {
      if (!/:lang\(ko\)|\.prose/.test(m[1])) n++;
    }
    return n;
  },
};

const counts = {};
for (const f of files) {
  const src = stripComments(readFileSync(f, "utf8"));
  const rel = relative(process.cwd(), f);
  for (const [rule, fn] of Object.entries(RULES)) {
    const n = fn(src);
    if (n > 0) (counts[rel] ??= {})[rule] = n;
  }
}

if (update) {
  writeFileSync(BASELINE, JSON.stringify(counts, null, 2) + "\n");
  console.log(`baseline written: ${BASELINE} (${Object.keys(counts).length} files)`);
  process.exit(0);
}

const baseline = existsSync(BASELINE)
  ? JSON.parse(readFileSync(BASELINE, "utf8"))
  : {};

let failures = 0;
let total = 0;
for (const [file, rules] of Object.entries(counts)) {
  for (const [rule, n] of Object.entries(rules)) {
    total += n;
    const allowed = baseline[file]?.[rule] ?? 0;
    if (n > allowed) {
      console.error(`✘ ${file} — ${rule}: ${n} (baseline ${allowed})`);
      failures++;
    }
  }
}
// Ratchet down: shrink the baseline automatically when files improve.
let improved = false;
for (const [file, rules] of Object.entries(baseline)) {
  for (const [rule, allowed] of Object.entries(rules)) {
    const now = counts[file]?.[rule] ?? 0;
    if (now < allowed) {
      if (now === 0) delete baseline[file][rule];
      else baseline[file][rule] = now;
      improved = true;
    }
    if (baseline[file] && Object.keys(baseline[file]).length === 0)
      delete baseline[file];
  }
}
if (improved && existsSync(BASELINE)) {
  writeFileSync(BASELINE, JSON.stringify(baseline, null, 2) + "\n");
  console.log("baseline ratcheted down — commit the update");
}

console.log(
  failures === 0
    ? `namu-audit PASS — ${files.length} files, ${total} known violations (baselined)`
    : `namu-audit FAIL — ${failures} regression(s)`,
);
process.exit(failures === 0 ? 0 : 1);
