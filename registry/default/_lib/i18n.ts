/**
 * Lightweight EN/FR translation utility for Daomey UI components.
 * All user-facing strings must have both 'en' and 'fr' keys.
 */

export type Locale = "en" | "fr"

export type TranslationMap = Record<string, Record<Locale, string>>

/**
 * Returns the translation for the given key and locale.
 * Falls back to 'en' if the locale key is missing.
 */
export function t(
  map: TranslationMap,
  key: string,
  locale: Locale = "en",
): string {
  const entry = map[key]
  if (!entry) {
    console.warn(`[daomey-ui] Missing translation key: "${key}"`)
    return key
  }
  return entry[locale] ?? entry["en"] ?? key
}

/**
 * Creates a bound translation function for a given locale.
 * Use this inside components to avoid passing locale to every call.
 *
 * @example
 * const translate = createTranslator("fr", MY_TRANSLATIONS)
 * translate("send_otp") // → "Envoyer le code"
 */
export function createTranslator(locale: Locale, map: TranslationMap) {
  return (key: string): string => t(map, key, locale)
}

/**
 * React hook version — returns a bound translator for the given locale.
 * Dependencies: React must be available in the consumer's project.
 */
export { useTranslation } from "./useTranslation"
