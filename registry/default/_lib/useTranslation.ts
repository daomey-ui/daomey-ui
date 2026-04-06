"use client"

import { useCallback } from "react"
import type { Locale, TranslationMap } from "./i18n"
import { t } from "./i18n"

/**
 * React hook that returns a bound translator function for the given locale.
 *
 * @example
 * const { translate } = useTranslation("fr", PHONE_AUTH_TRANSLATIONS)
 * translate("send_otp") // → "Envoyer le code"
 */
export function useTranslation(locale: Locale, map: TranslationMap) {
  const translate = useCallback(
    (key: string): string => t(map, key, locale),
    [locale, map],
  )
  return { translate, locale }
}
