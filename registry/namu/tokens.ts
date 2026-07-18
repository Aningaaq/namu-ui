/**
 * namu-ui canonical design tokens — the single source of truth.
 *
 * Every generated artifact derives from this file:
 *   - registry/namu/styles/tokens.css   (scripts/build-tokens.ts)
 *   - core/namu-core.css                (scripts/build-core.ts)
 *   - registry.json cssVars             (scripts/build-registry.ts)
 *
 * Provenance markers:
 *   [T] confirmed from Toss primary sources (assets-fe.toss.im/tds/style.css,
 *       @toss/tds-colors 0.1.0, @toss/tds-typography 0.0.3,
 *       @toss/tds-easings 0.0.1, @toss/tds-mobile 2.5.0, tds-pc 3.257.0)
 *   [P] proposed in the Toss spirit (not a measured Toss value)
 *   [X] adopted external pattern (Radix / Park UI / M3), noted inline
 *
 * Values are stated facts (hex/px/bezier coordinates); no Toss code is used.
 */

export interface Adaptive {
  light: string;
  dark: string;
}

const a = (light: string, dark: string): Adaptive => ({ light, dark });

/* ------------------------------------------------------------------ *
 * 1. Color primitives [T]
 * The dark ramps invert (grey) or re-curve (blue) — they are measured
 * pairs, not programmatic transforms.
 * ------------------------------------------------------------------ */

export const palette = {
  grey: {
    50: a("#f9fafb", "#202027"),
    100: a("#f2f4f6", "#2c2c35"),
    200: a("#e5e8eb", "#3c3c47"),
    300: a("#d1d6db", "#4d4d59"),
    400: a("#b0b8c1", "#62626d"),
    500: a("#8b95a1", "#7e7e87"),
    600: a("#6b7684", "#9e9ea4"),
    700: a("#4e5968", "#c3c3c6"),
    800: a("#333d4b", "#e4e4e5"),
    900: a("#191f28", "#ffffff"),
  },
  blue: {
    50: a("#e8f3ff", "#202c4d"),
    100: a("#c9e2ff", "#23386a"),
    200: a("#90c2ff", "#25478c"),
    300: a("#64a8ff", "#265ab3"),
    400: a("#4593fc", "#2970d9"),
    500: a("#3182f6", "#3485fa"),
    600: a("#2272eb", "#449bff"),
    700: a("#1b64da", "#61b0ff"),
    800: a("#1957c2", "#8fcdff"),
    900: a("#194aa6", "#c8e7ff"),
  },
  // Partial scales — only steps confirmed by research are present.
  red: {
    50: a("#ffeeee", "#3c2020"),
    400: a("#f66570", "#f66570"), // dark-mode danger text tone
    500: a("#f04452", "#f04251"),
    700: a("#d22030", "#f66570"),
    900: a("#a51926", "#a51926"),
  },
  green: {
    50: a("#f0faf6", "rgba(22, 187, 118, 0.16)"), // dark 50 unpublished → 16%-alpha recipe [P]
    500: a("#03b26c", "#16bb76"),
    700: a("#029359", "#16bb76"),
  },
  orange: {
    50: a("#fff3e0", "rgba(241, 134, 0, 0.16)"), // dark 50 unpublished → 16%-alpha recipe [P]
    500: a("#fe9800", "#f18600"),
    900: a("#e45600", "#e45600"),
  },
  yellow: {
    50: a("#fff9e7", "rgba(255, 177, 52, 0.16)"), // [P] as above
    500: a("#ffc342", "#ffb134"),
    900: a("#dd7d02", "#ffb134"),
  },
  teal: { 500: a("#18a5a5", "#2eaab2") },
  purple: { 500: a("#a234c7", "#ae3dd1") },
} as const;

/** Alpha-twin greys [T]: blue-tinted in light, lavender-tinted in dark. */
export const greyOpacity = {
  100: a("rgba(2, 32, 71, 0.05)", "rgba(217, 217, 255, 0.11)"),
  200: a("rgba(0, 27, 55, 0.1)", "rgba(222, 222, 255, 0.19)"),
  300: a("rgba(0, 29, 58, 0.18)", "rgba(222, 222, 255, 0.26)"),
} as const;

/* ------------------------------------------------------------------ *
 * 2. Semantic tokens — what components actually consume.
 * Emitted as bare CSS vars (--background …) in :root/.dark, matching
 * the shadcn slot convention so upstream cn-* styles pick them up.
 * ------------------------------------------------------------------ */

export const semantic: Record<string, Adaptive> = {
  /* Surface ladder [T] — dark elevation = lighter surface, never shadow */
  background: a("#ffffff", "#17171c"),
  "background-wash": a(palette.grey[100].light, "#101013"),
  foreground: a(palette.grey[900].light, "#ffffff"),
  card: a("#ffffff", "#202027"),
  "card-foreground": a(palette.grey[900].light, "#ffffff"),
  popover: a("#ffffff", "#2c2c35"),
  "popover-foreground": a(palette.grey[900].light, "#ffffff"),
  overlay: a("rgba(0, 0, 0, 0.2)", "rgba(0, 0, 0, 0.56)"),
  border: a(palette.grey[200].light, palette.grey[200].dark),
  press: a(greyOpacity[100].light, greyOpacity[100].dark),

  /* Brand + intents [T] */
  primary: a(palette.blue[500].light, palette.blue[500].dark),
  "primary-foreground": a("#ffffff", "#ffffff"),
  "primary-weak": a(palette.blue[50].light, greyOpacity[100].dark),
  "primary-weak-foreground": a(palette.blue[500].light, palette.blue[600].dark),
  "primary-disabled": a("#c9e2ff", "rgba(49, 130, 246, 0.2)"),
  /* Pressed-state steps [T]: fills darken one ramp step (dark ramps invert,
   * so the "stronger" step is brighter there — measured pairs, not math). */
  "primary-strong": a(palette.blue[600].light, palette.blue[600].dark),
  "destructive-strong": a(palette.red[700].light, palette.red[700].dark),
  "secondary-strong": a(palette.grey[200].light, palette.grey[200].dark),
  /* Toss "dark" button: near-black in light mode, elevated grey in dark. */
  inverse: a(palette.grey[900].light, palette.grey[100].dark),
  "inverse-foreground": a("#ffffff", "#ffffff"),
  secondary: a(palette.grey[100].light, palette.grey[100].dark),
  "secondary-foreground": a(palette.grey[700].light, palette.grey[700].dark),
  muted: a(palette.grey[100].light, palette.grey[100].dark),
  "muted-foreground": a(palette.grey[500].light, palette.grey[500].dark),
  accent: a(palette.blue[50].light, greyOpacity[100].dark),
  "accent-foreground": a(palette.blue[700].light, palette.blue[700].dark),
  destructive: a(palette.red[500].light, palette.red[500].dark),
  "destructive-foreground": a("#ffffff", "#ffffff"),
  "destructive-weak": a(palette.red[50].light, palette.red[50].dark),
  "destructive-weak-foreground": a(palette.red[500].light, palette.red[400].dark),
  success: a(palette.green[500].light, palette.green[500].dark),
  "success-weak": a(palette.green[50].light, palette.green[50].dark),
  "success-text": a(palette.green[700].light, palette.green[700].dark),
  warning: a(palette.orange[500].light, palette.orange[500].dark),
  "warning-weak": a(palette.orange[50].light, palette.orange[50].dark),
  "warning-text": a(palette.yellow[900].light, palette.yellow[900].dark),

  /* Controls */
  input: a(greyOpacity[200].light, greyOpacity[200].dark),
  "input-filled": a(palette.grey[50].light, palette.grey[50].dark),
  ring: a(palette.blue[500].light, palette.blue[500].dark),

  /* Links + prose (reading layer). Prose body is grey-800, softer than
   * foreground for sustained reading; brands may re-point --link. */
  link: a(palette.blue[500].light, palette.blue[500].dark),
  "prose-body": a(palette.grey[800].light, palette.grey[800].dark),
  "prose-muted": a(palette.grey[500].light, palette.grey[500].dark),
  "prose-rule": a(palette.grey[200].light, palette.grey[200].dark),

  /* Charts [P] — Toss hue assignment for generic series */
  "chart-1": a(palette.blue[500].light, palette.blue[500].dark),
  "chart-2": a(palette.green[500].light, palette.green[500].dark),
  "chart-3": a(palette.orange[500].light, palette.orange[500].dark),
  "chart-4": a(palette.purple[500].light, palette.purple[500].dark),
  "chart-5": a(palette.teal[500].light, palette.teal[500].dark),

  /* Sidebar slots (upstream cn-* reference them) — mapped to the ladder [P] */
  sidebar: a(palette.grey[50].light, "#17171c"),
  "sidebar-foreground": a(palette.grey[900].light, "#ffffff"),
  "sidebar-primary": a(palette.blue[500].light, palette.blue[500].dark),
  "sidebar-primary-foreground": a("#ffffff", "#ffffff"),
  "sidebar-accent": a(palette.grey[100].light, palette.grey[100].dark),
  "sidebar-accent-foreground": a(palette.grey[900].light, "#ffffff"),
  "sidebar-border": a(palette.grey[200].light, palette.grey[200].dark),
  "sidebar-ring": a(palette.blue[500].light, palette.blue[500].dark),
};

/* ------------------------------------------------------------------ *
 * 3. KR market-direction axis — independent semantic pair.
 * KR convention hard-coded: up = red, down = blue. NEVER aliased to
 * success/destructive. Color is never the only channel (components
 * must render ▲/▼/± glyphs — invariant-tested).
 * ------------------------------------------------------------------ */

export const market: Record<string, Adaptive> = {
  "market-up": a(palette.red[500].light, palette.red[500].dark),
  "market-up-weak": a(palette.red[50].light, palette.red[50].dark),
  "market-up-text": a(palette.red[700].light, palette.red[400].dark),
  "market-up-contrast": a("#ffffff", "#ffffff"),
  "market-down": a(palette.blue[500].light, palette.blue[500].dark),
  "market-down-weak": a(palette.blue[50].light, palette.blue[50].dark),
  "market-down-text": a(palette.blue[700].light, palette.blue[700].dark),
  "market-down-contrast": a("#ffffff", "#ffffff"),
  "market-flat": a(palette.grey[500].light, palette.grey[500].dark),
};

/* ------------------------------------------------------------------ *
 * 4. Typography
 * Scale [T] from tds-typography (px → rem/16 so browser font scaling
 * works). Family [P]: Pretendard — the official README "consistent
 * cross-environment" stack, verbatim.
 * ------------------------------------------------------------------ */

export const fontSans = `"Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, Roboto, "Helvetica Neue", "Segoe UI", "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", sans-serif`;

export const fontMono = `ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, "Liberation Mono", monospace`;

/** [T] size/line-height in px; emitted as rem. Roles are documentation
 *  aliases: display=t1 · title=t3 · heading=t4 · body=t5 · label=t6 · caption=t7 */
export const typeScale = {
  t1: { size: 30, lineHeight: 40 },
  t2: { size: 26, lineHeight: 35 },
  t3: { size: 22, lineHeight: 31 },
  t4: { size: 20, lineHeight: 29 },
  t5: { size: 17, lineHeight: 25.5 },
  t6: { size: 15, lineHeight: 22.5 },
  t7: { size: 13, lineHeight: 19.5 },
} as const;

export const typography = {
  /** Korean body: KRDS floor 150%; headings tighter (seed-design 135%). */
  lineHeightBody: "1.5",
  lineHeightHeading: "1.35",
  /** [P] KR product-UI convention (seed-design uses -0.02em; Toss ships 0).
   *  Tokenized so consumers can zero it out. */
  trackingBody: "-0.01em",
  trackingHeading: "0",
} as const;

/* ------------------------------------------------------------------ *
 * 4b. Reading register — field-measured KR editorial values
 * (Longblack 18px/1.9/620px · SmartEditor 1.8/680px · Brunch 2.0/700px ·
 * KLREQ/KRDS 150-160% floor). Hangul comfort is 25-35 chars per line;
 * Latin `ch`-based measures do not apply.
 * ------------------------------------------------------------------ */

/** Serif stack for the editorial voice. MaruBuri: Naver free license —
 *  commercial use OK, modify/redistribute OK, standalone resale
 *  prohibited (verified 2026-07-18 via fonts-archive mirror + noonnu;
 *  primary hangeul.naver.com unreachable from build env — terms
 *  consistent across sources). Fallbacks are SIL OFL. */
export const fontSerif = `"MaruBuri", "RIDIBatang", "Noto Serif KR", "Nanum Myeongjo", serif`;

export const measure = {
  /** ≈34 Hangul chars at 18px — the measured Longblack column. */
  reading: "620px",
  wide: "720px",
} as const;

/** Sizes in px (emitted as rem), line-heights unitless. Consumed by
 *  prose.css as runtime vars — deliberately NOT Tailwind registrations. */
export const readingScale = {
  r1: { size: 28, lineHeight: 1.35 },
  r2: { size: 23, lineHeight: 1.4 },
  r3: { size: 20, lineHeight: 1.45 },
  lead: { size: 20, lineHeight: 1.7 },
  body: { size: 18, lineHeight: 1.8 },
  quote: { size: 21, lineHeight: 1.7 },
  caption: { size: 14, lineHeight: 1.6 },
  footnote: { size: 13, lineHeight: 1.6 },
} as const;

export const readingTypography = {
  paragraphGap: "1.5em",
  paragraphGapLoose: "2em",
  /** data-reading-scale steps → prose root font-size (px). */
  readerSteps: { "-1": 16, "0": 18, "1": 20, "2": 22 } as Record<string, number>,
} as const;

/* ------------------------------------------------------------------ *
 * 4c. Brands — namu's own identities beyond the Toss-derived default.
 * A brand is a DELTA over the semantic set; the generator emits
 * fully-resolved [data-brand] blocks with per-brand light/dark slot
 * parity (dark compounds re-declare every slot the light block touches,
 * filled from the base dark values where the delta is silent).
 * Brands may re-point ONLY semantic slots + --font-heading +
 * --tracking-heading — never market/* or the surface-ladder doctrine.
 * ------------------------------------------------------------------ */

export interface BrandDelta {
  /** Semantic slot overrides, bare var names (e.g. "--primary"). */
  light: Record<string, string>;
  dark?: Record<string, string>;
  note: string;
}

export const brands: Record<string, BrandDelta> = {
  /** 잉크와 종이 — editorial monochrome. Identity carried by ink and
   *  paper, not hue: warm light surfaces, serif display, ink links.
   *  Dark mode stays the standard ladder. All values [P]. */
  ink: {
    light: {
      "--background": "#fdfcfa",
      "--background-wash": "#f7f5f1",
      "--card": "#fffefb",
      "--popover": "#fffefb",
      "--link": palette.grey[900].light,
      "--font-heading": fontSerif,
    },
    dark: {
      "--link": palette.grey[900].dark, // white ink on dark paper
      "--font-heading": fontSerif,
    },
    note: "Editorial voice: warm paper, MaruBuri display, ink links. Functional blue survives on controls.",
  },
  /** 모란 — violet product identity on the palette's one collision-free
   *  measured hue pair (purple-500). Ramp extensions are [P] proposed;
   *  chart-4 re-seeds to teal to free violet for primary. */
  moran: {
    light: {
      "--primary": palette.purple[500].light, // #a234c7 [T pair]
      "--primary-weak": "#f8eefc",
      "--primary-weak-foreground": palette.purple[500].light,
      "--primary-strong": "#8f2cb3",
      "--primary-disabled": "#e5c3f2",
      "--ring": palette.purple[500].light,
      "--accent": "#f8eefc",
      "--accent-foreground": "#7c26a0",
      "--chart-4": palette.teal[500].light,
      "--sidebar-primary": palette.purple[500].light,
      "--sidebar-ring": palette.purple[500].light,
      "--link": palette.purple[500].light,
      "--tracking-heading": "-0.02em",
    },
    dark: {
      "--primary": palette.purple[500].dark, // #ae3dd1 [T pair]
      "--primary-weak": "rgba(174, 61, 209, 0.16)",
      "--primary-weak-foreground": "#c983e0",
      "--primary-strong": "#c155e5",
      "--primary-disabled": "rgba(162, 52, 199, 0.25)",
      "--ring": palette.purple[500].dark,
      "--accent": "rgba(174, 61, 209, 0.16)",
      "--accent-foreground": "#c983e0",
      "--chart-4": palette.teal[500].dark,
      "--sidebar-primary": palette.purple[500].dark,
      "--sidebar-ring": palette.purple[500].dark,
      "--link": palette.purple[500].dark,
      "--tracking-heading": "-0.02em",
    },
    note: "Product voice: violet accent, tightened display tracking. No new font.",
  },
};

/* ------------------------------------------------------------------ *
 * 5. Radius [T] — discrete Toss steps, not a calc() ladder.
 * Button per-size radii (sm 8 / md 10 / lg 14 / xl 16) live in the
 * Button component; these are the shared surface steps.
 * ------------------------------------------------------------------ */

export const radius = {
  xs: "4px",
  sm: "8px",
  md: "12px", // toast, press overlay
  lg: "16px", // card, xlarge button
  xl: "20px", // bottom-sheet top corners
  "2xl": "24px", // outer sheet / large float
  "3xl": "28px",
  "4xl": "32px",
} as const;

/* ------------------------------------------------------------------ *
 * 6. Shadows [T] — floating layers ONLY; light mode ONLY.
 * Dark elevation is the surface ladder; dark shadow values are "none".
 * ------------------------------------------------------------------ */

export const shadow = {
  "float-s": a(
    "0 0 4px 0 rgba(2, 32, 71, 0.05), 0 4px 16px 0 rgba(2, 32, 71, 0.05)",
    "0 0 rgba(0, 0, 0, 0)",
  ),
  "float-m": a(
    "0 8px 16px 0 rgba(0, 27, 55, 0.1), 0 4px 8px 0 rgba(2, 32, 71, 0.05)",
    "0 0 rgba(0, 0, 0, 0)",
  ),
  "float-l": a(
    "0 24px 40px 0 rgba(0, 23, 51, 0.02), 0 16px 24px 0 rgba(0, 27, 55, 0.1), 0 0 8px 0 rgba(2, 32, 71, 0.05)",
    "0 0 rgba(0, 0, 0, 0)",
  ),
} as const;

/* ------------------------------------------------------------------ *
 * 7. Motion [T] — from @toss/tds-easings (values are facts).
 * Springs are consumed from lib/motion.ts (JS-side); beziers are CSS.
 * Rules: never `transition: all`; one motion per target.
 * ------------------------------------------------------------------ */

export const easing = {
  tds: "cubic-bezier(0.6, 0, 0, 0.6)",
  "out-tds": "cubic-bezier(0.25, 0.1, 0.25, 1)",
  expo: "cubic-bezier(0.16, 1, 0.3, 1)",
  back: "cubic-bezier(0.34, 1.56, 0.64, 1)",
  standard: "cubic-bezier(0.4, 0, 0.2, 1)", // observed on toss.im transitions
} as const;

export const duration = {
  instant: "50ms",
  fast: "100ms", // [T] state changes
  normal: "200ms", // [T] presses
  slow: "300ms",
  slower: "400ms",
} as const;

/** [T] stiffness/damping, mass 1 — tds-easings spring set. */
export const springs = {
  basic: { stiffness: 200, damping: 30 },
  small: { stiffness: 480, damping: 50 },
  quick: { stiffness: 800, damping: 55 },
  medium: { stiffness: 270, damping: 25 }, // TDS internal default
  large: { stiffness: 100, damping: 15 },
  slow: { stiffness: 70, damping: 20 },
  rapid: { stiffness: 1000, damping: 55 },
  bounce: { stiffness: 300, damping: 15 },
} as const;

/* ------------------------------------------------------------------ *
 * 8. Component metrics [T] — shared height scale (Park UI discipline).
 * ------------------------------------------------------------------ */

export const metrics = {
  /** Button heights by size; xlarge (56) is the default CTA. */
  buttonHeight: { sm: 32, md: 38, lg: 48, xl: 56 },
  buttonRadius: { sm: 8, md: 10, lg: 14, xl: 16 },
  inputHeight: 48,
  textFieldHeight: 52,
  navbarHeight: 60,
  /** The signature Toss density: screen gutter & list-row padding. */
  gutter: 24,
  touchTarget: 44, // KWCAG ~6mm + WCAG 2.2 floor
} as const;

/* ------------------------------------------------------------------ *
 * Derived var maps (used by the build scripts)
 * ------------------------------------------------------------------ */

const px = (n: number) => `${n / 16}rem`;

/** All bare runtime vars, per mode: --background, --market-up, --shadow-float-s … */
export function runtimeVars(mode: "light" | "dark"): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [name, v] of Object.entries(semantic)) out[`--${name}`] = v[mode];
  for (const [name, v] of Object.entries(market)) out[`--${name}`] = v[mode];
  for (const [name, v] of Object.entries(shadow)) out[`--shadow-${name}`] = v[mode];
  if (mode === "light") {
    // Mode-invariant vars ride in the light block only.
    out["--font-sans"] = fontSans;
    // Runtime seam for brand display faces; defaults to sans (zero diff).
    out["--font-heading"] = "var(--font-sans)";
    out["--font-serif"] = fontSerif;
    out["--lh-body"] = typography.lineHeightBody;
    out["--lh-heading"] = typography.lineHeightHeading;
    out["--tracking-body"] = typography.trackingBody;
    out["--tracking-heading"] = typography.trackingHeading;
    out["--radius"] = radius.lg; // base radius for anything referencing it
    for (const [k, v] of Object.entries(duration)) out[`--duration-${k}`] = v;
    // Reading register (consumed by prose.css; no Tailwind registrations)
    out["--measure-reading"] = measure.reading;
    out["--measure-wide"] = measure.wide;
    for (const [k, v] of Object.entries(readingScale)) {
      out[`--reading-${k}`] = `${v.size / 16}rem`;
      out[`--reading-${k}-lh`] = String(v.lineHeight);
    }
    out["--prose-gap"] = readingTypography.paragraphGap;
  }
  return out;
}

/**
 * Resolved brand CSS blocks (selector → vars). Each brand emits a light
 * block and a dark COMPOUND block over the IDENTICAL slot set (union of
 * the delta's light+dark keys) — without the parity fill, brand-light
 * values would beat `.dark` at equal specificity and leak into dark mode.
 */
export function brandBlocks(): Record<string, Record<string, string>> {
  const baseLight = runtimeVars("light");
  const baseDark = runtimeVars("dark");
  const out: Record<string, Record<string, string>> = {};
  for (const [name, delta] of Object.entries(brands)) {
    const keys = [
      ...new Set([...Object.keys(delta.light), ...Object.keys(delta.dark ?? {})]),
    ];
    const light: Record<string, string> = {};
    const dark: Record<string, string> = {};
    for (const k of keys) {
      light[k] = delta.light[k] ?? baseLight[k];
      // Mode-invariant base vars only exist in the light block; fall back.
      dark[k] = delta.dark?.[k] ?? baseDark[k] ?? baseLight[k];
      if (light[k] === undefined || dark[k] === undefined) {
        throw new Error(`brand ${name}: no base value for ${k}`);
      }
    }
    out[`[data-brand="${name}"]`] = light;
    out[`.dark [data-brand="${name}"], [data-brand="${name}"].dark`] = dark;
  }
  return out;
}

/** Tailwind v4 `@theme inline` registrations → utility classes. */
export function themeRegistrations(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const name of Object.keys(semantic)) {
    // input-filled etc. are colors too; every semantic slot registers as a color.
    out[`--color-${name}`] = `var(--${name})`;
  }
  for (const name of Object.keys(market)) out[`--color-${name}`] = `var(--${name})`;
  out["--font-sans"] = "var(--font-sans)";
  out["--font-heading"] = "var(--font-heading)"; // runtime var — brands re-point it
  out["--font-serif"] = "var(--font-serif)";
  out["--font-mono"] = fontMono;
  for (const [k, v] of Object.entries(typeScale)) {
    out[`--text-${k}`] = px(v.size);
    out[`--text-${k}--line-height`] = px(v.lineHeight);
  }
  for (const [k, v] of Object.entries(radius)) out[`--radius-${k}`] = v;
  for (const k of Object.keys(shadow)) {
    // shadow-s / shadow-m / shadow-l utilities, auto-none in dark via the var.
    out[`--shadow-${k.replace("float-", "")}`] = `var(--shadow-${k})`;
  }
  for (const [k, v] of Object.entries(easing)) out[`--ease-${k}`] = v;
  out["--tracking-body"] = "var(--tracking-body)";
  out["--tracking-heading"] = "var(--tracking-heading)";
  return out;
}
