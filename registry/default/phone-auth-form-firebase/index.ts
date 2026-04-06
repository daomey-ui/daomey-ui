import {
  type Auth,
  RecaptchaVerifier,
  signInWithPhoneNumber,
  type ConfirmationResult,
} from "firebase/auth"
import type { PhoneAuthAdapter } from "@/registry/default/phone-auth-form/adapter.types"

/**
 * Creates a Firebase adapter for PhoneAuthForm.
 *
 * Uses Firebase Auth phone sign-in with invisible reCAPTCHA.
 * Requires Phone sign-in to be enabled in your Firebase project.
 *
 * ⚠️  reCAPTCHA requires a DOM — call this inside a useEffect or after mount.
 *     Pass `recaptchaContainerId` matching a <div id="..."> in your layout.
 *
 * @example
 * import { getAuth } from "firebase/auth"
 * import { createFirebasePhoneAuthAdapter } from "@/components/daomey/phone-auth-form-firebase"
 * import { PhoneAuthForm } from "@/components/daomey/phone-auth-form/PhoneAuthForm"
 *
 * const auth = getAuth(app)
 *
 * <div id="recaptcha-container" />
 * <PhoneAuthForm
 *   adapter={createFirebasePhoneAuthAdapter(auth, "recaptcha-container")}
 *   onSuccess={(user) => console.log(user)}
 * />
 */
export function createFirebasePhoneAuthAdapter(
  auth: Auth,
  recaptchaContainerId: string = "daomey-recaptcha",
): PhoneAuthAdapter {
  let confirmationResult: ConfirmationResult | null = null

  return {
    async sendOtp(phone) {
      try {
        const verifier = new RecaptchaVerifier(auth, recaptchaContainerId, {
          size: "invisible",
        })
        confirmationResult = await signInWithPhoneNumber(auth, phone, verifier)
        return { success: true }
      } catch (err) {
        const message = err instanceof Error ? err.message : "Failed to send OTP"
        return { success: false, error: message }
      }
    },

    async verifyOtp(_phone, otp) {
      if (!confirmationResult) {
        return { user: null, error: "No pending OTP. Call sendOtp first." }
      }
      try {
        const credential = await confirmationResult.confirm(otp)
        return { user: credential.user }
      } catch (err) {
        const message = err instanceof Error ? err.message : "Invalid OTP"
        return { user: null, error: message }
      }
    },
  }
}
