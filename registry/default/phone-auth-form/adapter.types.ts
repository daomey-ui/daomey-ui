/**
 * PhoneAuthAdapter — the public contract every auth backend must implement.
 *
 * Consumers either:
 *  1. Install phone-auth-form-supabase for a ready-made Supabase implementation
 *  2. Install phone-auth-form-firebase for a ready-made Firebase implementation
 *  3. Implement this interface themselves for any other backend
 *
 * @example — custom adapter
 * const myAdapter: PhoneAuthAdapter = {
 *   sendOtp: async (phone) => {
 *     const res = await fetch("/api/auth/send-otp", {
 *       method: "POST", body: JSON.stringify({ phone }),
 *     })
 *     return res.ok ? { success: true } : { success: false, error: "Failed" }
 *   },
 *   verifyOtp: async (phone, otp) => {
 *     const res = await fetch("/api/auth/verify-otp", {
 *       method: "POST", body: JSON.stringify({ phone, otp }),
 *     })
 *     const data = await res.json()
 *     return res.ok ? { user: data.user } : { user: null, error: data.message }
 *   },
 * }
 */
export interface PhoneAuthAdapter {
  /**
   * Send an OTP SMS to the given E.164 phone number.
   * @param phone — full number with country code, e.g. "+22997000000"
   */
  sendOtp(phone: string): Promise<{ success: boolean; error?: string }>

  /**
   * Verify the OTP the user entered.
   * @param phone — same number used in sendOtp
   * @param otp   — the code the user typed (typically 6 digits)
   * @returns `user` — backend-specific session/user object; cast in the consumer
   */
  verifyOtp(
    phone: string,
    otp: string,
  ): Promise<{ user: unknown; error?: string }>
}
