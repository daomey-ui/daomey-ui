"use client"

import * as React from "react"
import { OtpInput } from "@/registry/default/otp-input/OtpInput"
import {
  AFRICAN_PHONE_CODES,
  DEFAULT_COUNTRY,
  type PhoneCountryCode,
} from "@/registry/default/_lib/phoneCountryCodes"
import { useTranslation } from "@/registry/default/_lib/useTranslation"
import { useOfflineStatus } from "@/registry/default/_lib/useOfflineStatus"
import { useRetry } from "@/registry/default/_lib/useRetry"
import type { PhoneAuthAdapter } from "./adapter.types"
import type { Locale } from "@/registry/default/_lib/i18n"

// ─── Translations ─────────────────────────────────────────────────────────────

const TRANSLATIONS = {
  phone_label: { en: "Phone number", fr: "Numéro de téléphone" },
  phone_placeholder: { en: "7X XXX XXXX", fr: "7X XXX XXXX" },
  send_otp: { en: "Send code", fr: "Envoyer le code" },
  sending: { en: "Sending…", fr: "Envoi en cours…" },
  otp_label: { en: "Verification code", fr: "Code de vérification" },
  otp_hint: { en: "Enter the 6-digit code sent to", fr: "Entrez le code à 6 chiffres envoyé au" },
  verify: { en: "Verify", fr: "Vérifier" },
  verifying: { en: "Verifying…", fr: "Vérification…" },
  resend: { en: "Resend code", fr: "Renvoyer le code" },
  resend_in: { en: "Resend in", fr: "Renvoyer dans" },
  change_number: { en: "Change number", fr: "Changer de numéro" },
  offline_warning: {
    en: "You appear to be offline. Please check your connection.",
    fr: "Vous semblez être hors ligne. Vérifiez votre connexion.",
  },
  invalid_phone: { en: "Enter a valid phone number", fr: "Entrez un numéro valide" },
  error_send: { en: "Failed to send code. Try again.", fr: "Échec de l'envoi. Réessayez." },
  error_verify: { en: "Invalid code. Try again.", fr: "Code incorrect. Réessayez." },
  seconds: { en: "s", fr: "s" },
}

// ─── Types ────────────────────────────────────────────────────────────────────

export interface PhoneAuthFormProps {
  /** Required: backend adapter — use a ready-made adapter or implement PhoneAuthAdapter yourself */
  adapter: PhoneAuthAdapter
  /** Called with the opaque user object returned by adapter.verifyOtp on success */
  onSuccess: (user: unknown) => void
  /** Display language. Default: "en" */
  locale?: Locale
  /** Override the default country. Default: Benin (+229) */
  defaultCountry?: PhoneCountryCode
  /** OTP length. Default: 6 */
  otpLength?: number
  /** Seconds before allowing resend. Default: 60 */
  resendCooldown?: number
  /** Additional CSS class on the root element */
  className?: string
}

type Step = "phone" | "otp"

// ─── Component ────────────────────────────────────────────────────────────────

export function PhoneAuthForm({
  adapter,
  onSuccess,
  locale = "en",
  defaultCountry = DEFAULT_COUNTRY,
  otpLength = 6,
  resendCooldown = 60,
  className,
}: PhoneAuthFormProps) {
  const { translate } = useTranslation(locale, TRANSLATIONS)
  const isOnline = useOfflineStatus()
  const { execute: sendWithRetry, isRetrying: isSendRetrying } = useRetry({ maxAttempts: 3 })

  const [step, setStep] = React.useState<Step>("phone")
  const [country, setCountry] = React.useState<PhoneCountryCode>(defaultCountry)
  const [localPhone, setLocalPhone] = React.useState("")
  const [otp, setOtp] = React.useState("")
  const [isLoading, setIsLoading] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)
  const [cooldown, setCooldown] = React.useState(0)

  const fullPhone = `${country.dialCode}${localPhone.replace(/\s/g, "")}`

  // ── Cooldown timer ──────────────────────────────────────────────────────────
  React.useEffect(() => {
    if (cooldown <= 0) return
    const id = setInterval(() => setCooldown((c) => c - 1), 1000)
    return () => clearInterval(id)
  }, [cooldown])

  // ── Send OTP ────────────────────────────────────────────────────────────────
  const handleSendOtp = async () => {
    if (!localPhone.trim()) { setError(translate("invalid_phone")); return }
    setError(null)
    setIsLoading(true)
    try {
      const result = await sendWithRetry(() => adapter.sendOtp(fullPhone))
      if (result.success) {
        setStep("otp")
        setCooldown(resendCooldown)
      } else {
        setError(result.error ?? translate("error_send"))
      }
    } catch {
      setError(translate("error_send"))
    } finally {
      setIsLoading(false)
    }
  }

  // ── Verify OTP ──────────────────────────────────────────────────────────────
  const handleVerifyOtp = async () => {
    if (otp.length !== otpLength) return
    setError(null)
    setIsLoading(true)
    try {
      const result = await adapter.verifyOtp(fullPhone, otp)
      if (result.user) {
        onSuccess(result.user)
      } else {
        setError(result.error ?? translate("error_verify"))
        setOtp("")
      }
    } catch {
      setError(translate("error_verify"))
    } finally {
      setIsLoading(false)
    }
  }

  // ── Auto-verify when OTP is complete ────────────────────────────────────────
  React.useEffect(() => {
    if (otp.length === otpLength) { handleVerifyOtp() }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [otp])

  // ─── Render ────────────────────────────────────────────────────────────────

  return (
    <div className={`daomey-phone-auth ${className ?? ""}`} data-step={step}>
      {/* Offline banner */}
      {!isOnline && (
        <div role="alert" className="daomey-phone-auth__offline">
          <span>⚠</span> {translate("offline_warning")}
        </div>
      )}

      {step === "phone" && (
        <div className="daomey-phone-auth__step">
          <label className="daomey-phone-auth__label" htmlFor="daomey-phone-input">
            {translate("phone_label")}
          </label>

          <div className="daomey-phone-auth__phone-row">
            {/* Country selector */}
            <select
              className="daomey-phone-auth__country-select"
              value={country.iso}
              onChange={(e) => {
                const found = AFRICAN_PHONE_CODES.find((c) => c.iso === e.target.value)
                if (found) setCountry(found)
              }}
              aria-label="Country code"
            >
              {AFRICAN_PHONE_CODES.map((c) => (
                <option key={c.iso} value={c.iso}>
                  {c.flag} {c.dialCode}
                </option>
              ))}
            </select>

            {/* Phone input */}
            <input
              id="daomey-phone-input"
              type="tel"
              className="daomey-phone-auth__phone-input"
              placeholder={country.example}
              value={localPhone}
              onChange={(e) => setLocalPhone(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter") handleSendOtp() }}
              disabled={isLoading || !isOnline}
              autoComplete="tel-national"
              inputMode="tel"
            />
          </div>

          {error && <p className="daomey-phone-auth__error" role="alert">{error}</p>}

          <button
            className="daomey-phone-auth__btn daomey-phone-auth__btn--primary"
            onClick={handleSendOtp}
            disabled={isLoading || !isOnline || isSendRetrying}
          >
            {isLoading ? translate("sending") : translate("send_otp")}
          </button>
        </div>
      )}

      {step === "otp" && (
        <div className="daomey-phone-auth__step">
          <p className="daomey-phone-auth__hint">
            {translate("otp_hint")} <strong>{fullPhone}</strong>
          </p>

          <OtpInput
            length={otpLength}
            value={otp}
            onChange={setOtp}
            disabled={isLoading}
            aria-label={translate("otp_label")}
          />

          {error && <p className="daomey-phone-auth__error" role="alert">{error}</p>}

          {isLoading && (
            <p className="daomey-phone-auth__loading">{translate("verifying")}</p>
          )}

          <div className="daomey-phone-auth__actions">
            <button
              className="daomey-phone-auth__btn daomey-phone-auth__btn--ghost"
              onClick={() => { setStep("phone"); setOtp(""); setError(null) }}
              disabled={isLoading}
            >
              {translate("change_number")}
            </button>

            <button
              className="daomey-phone-auth__btn daomey-phone-auth__btn--ghost"
              onClick={handleSendOtp}
              disabled={isLoading || cooldown > 0 || !isOnline}
            >
              {cooldown > 0
                ? `${translate("resend_in")} ${cooldown}${translate("seconds")}`
                : translate("resend")}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
