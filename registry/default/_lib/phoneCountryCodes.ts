/**
 * Curated list of African country dial codes.
 * Covers West, Central, East, and Southern Africa.
 * Sorted by country name for display in dropdowns.
 */

export interface PhoneCountryCode {
  /** ISO 3166-1 alpha-2 country code */
  iso: string
  /** Country name in English */
  name: string
  /** Country name in French */
  nameFr: string
  /** Dial prefix (e.g. "+225") */
  dialCode: string
  /** Flag emoji */
  flag: string
  /** Example local number format (digits only, no country code) */
  example: string
}

export const AFRICAN_PHONE_CODES: PhoneCountryCode[] = [
  // West Africa
  { iso: "BJ", name: "Benin", nameFr: "Bénin", dialCode: "+229", flag: "🇧🇯", example: "97000000" },
  { iso: "BF", name: "Burkina Faso", nameFr: "Burkina Faso", dialCode: "+226", flag: "🇧🇫", example: "70000000" },
  { iso: "CI", name: "Côte d'Ivoire", nameFr: "Côte d'Ivoire", dialCode: "+225", flag: "🇨🇮", example: "0700000000" },
  { iso: "GM", name: "Gambia", nameFr: "Gambie", dialCode: "+220", flag: "🇬🇲", example: "3000000" },
  { iso: "GH", name: "Ghana", nameFr: "Ghana", dialCode: "+233", flag: "🇬🇭", example: "240000000" },
  { iso: "GN", name: "Guinea", nameFr: "Guinée", dialCode: "+224", flag: "🇬🇳", example: "620000000" },
  { iso: "GW", name: "Guinea-Bissau", nameFr: "Guinée-Bissau", dialCode: "+245", flag: "🇬🇼", example: "5550000" },
  { iso: "LR", name: "Liberia", nameFr: "Libéria", dialCode: "+231", flag: "🇱🇷", example: "770000000" },
  { iso: "ML", name: "Mali", nameFr: "Mali", dialCode: "+223", flag: "🇲🇱", example: "65000000" },
  { iso: "MR", name: "Mauritania", nameFr: "Mauritanie", dialCode: "+222", flag: "🇲🇷", example: "22000000" },
  { iso: "NE", name: "Niger", nameFr: "Niger", dialCode: "+227", flag: "🇳🇪", example: "93000000" },
  { iso: "NG", name: "Nigeria", nameFr: "Nigéria", dialCode: "+234", flag: "🇳🇬", example: "8021234567" },
  { iso: "SN", name: "Senegal", nameFr: "Sénégal", dialCode: "+221", flag: "🇸🇳", example: "701234567" },
  { iso: "SL", name: "Sierra Leone", nameFr: "Sierra Leone", dialCode: "+232", flag: "🇸🇱", example: "25000000" },
  { iso: "TG", name: "Togo", nameFr: "Togo", dialCode: "+228", flag: "🇹🇬", example: "90000000" },

  // Central Africa
  { iso: "CM", name: "Cameroon", nameFr: "Cameroun", dialCode: "+237", flag: "🇨🇲", example: "670000000" },
  { iso: "CF", name: "Central African Republic", nameFr: "République centrafricaine", dialCode: "+236", flag: "🇨🇫", example: "70000000" },
  { iso: "TD", name: "Chad", nameFr: "Tchad", dialCode: "+235", flag: "🇹🇩", example: "63000000" },
  { iso: "CG", name: "Republic of Congo", nameFr: "République du Congo", dialCode: "+242", flag: "🇨🇬", example: "060000000" },
  { iso: "CD", name: "DR Congo", nameFr: "RD Congo", dialCode: "+243", flag: "🇨🇩", example: "991234567" },
  { iso: "GA", name: "Gabon", nameFr: "Gabon", dialCode: "+241", flag: "🇬🇦", example: "06000000" },

  // East Africa
  { iso: "ET", name: "Ethiopia", nameFr: "Éthiopie", dialCode: "+251", flag: "🇪🇹", example: "911234567" },
  { iso: "KE", name: "Kenya", nameFr: "Kenya", dialCode: "+254", flag: "🇰🇪", example: "712345678" },
  { iso: "RW", name: "Rwanda", nameFr: "Rwanda", dialCode: "+250", flag: "🇷🇼", example: "720000000" },
  { iso: "TZ", name: "Tanzania", nameFr: "Tanzanie", dialCode: "+255", flag: "🇹🇿", example: "621234567" },
  { iso: "UG", name: "Uganda", nameFr: "Ouganda", dialCode: "+256", flag: "🇺🇬", example: "712345678" },

  // Southern Africa
  { iso: "MW", name: "Malawi", nameFr: "Malawi", dialCode: "+265", flag: "🇲🇼", example: "991234567" },
  { iso: "ZA", name: "South Africa", nameFr: "Afrique du Sud", dialCode: "+27", flag: "🇿🇦", example: "711234567" },
  { iso: "ZM", name: "Zambia", nameFr: "Zambie", dialCode: "+260", flag: "🇿🇲", example: "955000000" },
  { iso: "ZW", name: "Zimbabwe", nameFr: "Zimbabwe", dialCode: "+263", flag: "🇿🇼", example: "712345678" },
]

/**
 * Find a country code entry by ISO code.
 */
export function findByIso(iso: string): PhoneCountryCode | undefined {
  return AFRICAN_PHONE_CODES.find((c) => c.iso === iso)
}

/**
 * Find a country code entry by dial code (e.g. "+225").
 */
export function findByDialCode(dialCode: string): PhoneCountryCode | undefined {
  return AFRICAN_PHONE_CODES.find((c) => c.dialCode === dialCode)
}

/** Default country for Daomey UI: Benin (+229) — the author's roots. */
export const DEFAULT_COUNTRY: PhoneCountryCode = AFRICAN_PHONE_CODES.find(
  (c) => c.iso === "BJ",
)!
