/**
 * Korean won formatting.
 *
 * Two registers, per KR fintech convention:
 *  - `formatKRW`  — precise/transactional: full digits, 3-digit commas
 *                   (₩12,345,678). Use where exact won matters.
 *  - `formatKRWCompact` — glanceable: 만/억/조 grouping (1,234만원,
 *                   1.2억원). Use for dashboards and headline numbers.
 *
 * Amounts are whole won (KR UIs do not show fractional won).
 */

const MAN = 10_000;
const EOK = 100_000_000;
const JO = 1_000_000_000_000;

export interface FormatKRWOptions {
  /** "symbol" → ₩12,345,678 · "suffix" → 12,345,678원 · "none" → 12,345,678 */
  style?: "symbol" | "suffix" | "none";
  /** Show an explicit "+" for positive values (deltas). Default false. */
  signed?: boolean;
}

export function formatKRW(amount: number, opts: FormatKRWOptions = {}): string {
  const { style = "symbol", signed = false } = opts;
  const whole = Math.round(amount);
  const sign = whole < 0 ? "−" : signed && whole > 0 ? "+" : "";
  const digits = Math.abs(whole).toLocaleString("ko-KR");
  if (style === "suffix") return `${sign}${digits}원`;
  if (style === "none") return `${sign}${digits}`;
  return `${sign}₩${digits}`;
}

export interface FormatKRWCompactOptions {
  /** Significant decimals on the leading unit (default 1): 1.2억원 */
  decimals?: number;
  /** Append 원 (default true). */
  suffix?: boolean;
  signed?: boolean;
}

export function formatKRWCompact(
  amount: number,
  opts: FormatKRWCompactOptions = {},
): string {
  const { decimals = 1, suffix = true, signed = false } = opts;
  const whole = Math.round(amount);
  const sign = whole < 0 ? "−" : signed && whole > 0 ? "+" : "";
  const abs = Math.abs(whole);
  const tail = suffix ? "원" : "";

  const unit = (div: number, label: string) => {
    const value = abs / div;
    const rounded =
      value >= 100 || decimals === 0
        ? Math.round(value).toLocaleString("ko-KR")
        : value.toFixed(decimals).replace(/\.0+$/, "");
    return `${sign}${rounded}${label}${tail}`;
  };

  if (abs >= JO) return unit(JO, "조");
  if (abs >= EOK) return unit(EOK, "억");
  if (abs >= MAN) return unit(MAN, "만");
  return `${sign}${abs.toLocaleString("ko-KR")}${tail}`;
}
