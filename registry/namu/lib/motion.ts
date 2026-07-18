/**
 * namu-ui motion vocabulary.
 *
 * Beziers/durations mirror the CSS tokens (--ease-*, --duration-*); the
 * spring set is for JS animation libraries (framer-motion `transition`
 * shape). Values are stated as literals so this file is self-contained
 * when installed into a consumer app — a test in the namu-ui repo keeps
 * them in sync with registry/namu/tokens.ts.
 *
 * House rules: never `transition: all`; one motion per target; prefer
 * CSS transitions, reach for springs only in choreography.
 */

export const easing = {
  tds: "cubic-bezier(0.6, 0, 0, 0.6)",
  outTds: "cubic-bezier(0.25, 0.1, 0.25, 1)",
  expo: "cubic-bezier(0.16, 1, 0.3, 1)",
  back: "cubic-bezier(0.34, 1.56, 0.64, 1)",
  standard: "cubic-bezier(0.4, 0, 0.2, 1)",
} as const;

export const duration = {
  instant: 50,
  fast: 100, // state changes
  normal: 200, // presses
  slow: 300,
  slower: 400,
} as const;

/** Spring presets (stiffness/damping, mass 1). `medium` is the default. */
export const springs = {
  basic: { type: "spring", stiffness: 200, damping: 30, mass: 1 },
  small: { type: "spring", stiffness: 480, damping: 50, mass: 1 },
  quick: { type: "spring", stiffness: 800, damping: 55, mass: 1 },
  medium: { type: "spring", stiffness: 270, damping: 25, mass: 1 },
  large: { type: "spring", stiffness: 100, damping: 15, mass: 1 },
  slow: { type: "spring", stiffness: 70, damping: 20, mass: 1 },
  rapid: { type: "spring", stiffness: 1000, damping: 55, mass: 1 },
  bounce: { type: "spring", stiffness: 300, damping: 15, mass: 1 },
} as const;

export type SpringName = keyof typeof springs;
