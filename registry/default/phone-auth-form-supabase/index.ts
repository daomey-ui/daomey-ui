import type { SupabaseClient } from "@supabase/supabase-js"
import type { PhoneAuthAdapter } from "@/registry/default/phone-auth-form/adapter.types"

/**
 * Creates a Supabase adapter for PhoneAuthForm.
 *
 * Uses Supabase Auth's built-in phone sign-in (SMS OTP).
 * Requires phone auth to be enabled in your Supabase project settings.
 *
 * @example
 * import { createClient } from "@supabase/supabase-js"
 * import { createSupabasePhoneAuthAdapter } from "@/components/daomey/phone-auth-form-supabase"
 * import { PhoneAuthForm } from "@/components/daomey/phone-auth-form/PhoneAuthForm"
 *
 * const supabase = createClient(url, anonKey)
 *
 * <PhoneAuthForm
 *   adapter={createSupabasePhoneAuthAdapter(supabase)}
 *   onSuccess={(user) => console.log(user)}
 * />
 */
export function createSupabasePhoneAuthAdapter(
  client: SupabaseClient,
): PhoneAuthAdapter {
  return {
    async sendOtp(phone) {
      const { error } = await client.auth.signInWithOtp({ phone })
      if (error) return { success: false, error: error.message }
      return { success: true }
    },

    async verifyOtp(phone, otp) {
      const { data, error } = await client.auth.verifyOtp({
        phone,
        token: otp,
        type: "sms",
      })
      if (error) return { user: null, error: error.message }
      return { user: data.user }
    },
  }
}
