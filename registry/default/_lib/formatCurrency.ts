/**
 * Currency formatting for African markets.
 *
 * Supported currencies:
 *  - XOF  (CFA Franc BCEAO)  — no decimal places
 *  - GHS  (Ghanaian Cedi)    — 2 decimal places
 *  - NGN  (Nigerian Naira)   — 2 decimal places
 *  - KES  (Kenyan Shilling)  — 2 decimal places
 *  - ZAR  (South African Rand) — 2 decimal places
 */

export type AfricanCurrency = "XOF" | "GHS" | "NGN" | "KES" | "ZAR"

const CURRENCY_CONFIG: Record<
  AfricanCurrency,
  { symbol: string; decimals: number; locale: string }
> = {
  XOF: { symbol: "CFA", decimals: 0, locale: "fr-SN" },
  GHS: { symbol: "GH₵", decimals: 2, locale: "en-GH" },
  NGN: { symbol: "₦", decimals: 2, locale: "en-NG" },
  KES: { symbol: "KSh", decimals: 2, locale: "en-KE" },
  ZAR: { symbol: "R", decimals: 2, locale: "en-ZA" },
}

/**
 * Format an amount in the given African currency.
 * XOF never shows decimal places.
 *
 * @example
 * formatCurrency(5000, "XOF") // → "5 000 CFA"
 * formatCurrency(99.5, "GHS") // → "GH₵99.50"
 */
export function formatCurrency(
  amount: number,
  currency: AfricanCurrency,
): string {
  const config = CURRENCY_CONFIG[currency]
  try {
    return new Intl.NumberFormat(config.locale, {
      style: "currency",
      currency,
      minimumFractionDigits: config.decimals,
      maximumFractionDigits: config.decimals,
    }).format(amount)
  } catch {
    // Fallback for environments where Intl currency data is limited
    const formatted = amount.toFixed(config.decimals)
    return `${config.symbol}${formatted}`
  }
}

/**
 * Parse a raw user input string into a number for the given currency.
 * Handles comma/period decimal separators.
 */
export function parseCurrencyInput(
  raw: string,
  currency: AfricanCurrency,
): number | null {
  const config = CURRENCY_CONFIG[currency]
  // Remove currency symbols and whitespace
  const cleaned = raw.replace(/[^\d.,]/g, "").trim()
  if (!cleaned) return null

  const value = config.decimals === 0
    ? parseInt(cleaned.replace(/[.,]/g, ""), 10)
    : parseFloat(cleaned.replace(",", "."))

  return isNaN(value) ? null : value
}
