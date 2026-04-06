/**
 * KycUploadAdapter — the contract any file-storage backend must implement.
 *
 * Consumers implement this themselves or use:
 *  - kyc-upload-supabase (Supabase Storage)
 *  - kyc-upload-firebase (Firebase Storage)
 *
 * @example — custom REST adapter
 * const myAdapter: KycUploadAdapter = {
 *   upload: async (file, docType, onProgress) => {
 *     const form = new FormData()
 *     form.append("file", file)
 *     form.append("type", docType)
 *     const res = await fetch("/api/kyc/upload", { method: "POST", body: form })
 *     const data = await res.json()
 *     return res.ok ? { url: data.url } : { url: "", error: data.message }
 *   },
 * }
 */

export type KycDocumentType =
  | "national_id"
  | "passport"
  | "drivers_license"
  | "residence_permit"
  | "utility_bill"
  | "selfie"

export interface KycUploadResult {
  /** Public or signed URL of the uploaded document */
  url: string
  /** Storage path for internal reference (useful for server-side verification) */
  path?: string
  error?: string
}

export interface KycUploadAdapter {
  /**
   * Upload a KYC document file.
   * @param file       — the File object from the file input
   * @param docType    — the type of document being uploaded
   * @param onProgress — optional callback receiving upload progress 0–100
   */
  upload(
    file: File,
    docType: KycDocumentType,
    onProgress?: (percent: number) => void,
  ): Promise<KycUploadResult>
}
