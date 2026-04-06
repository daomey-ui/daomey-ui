import type { SupabaseClient } from "@supabase/supabase-js"
import type { KycUploadAdapter, KycDocumentType } from "@/registry/default/kyc-upload/adapter.types"

/**
 * Creates a Supabase Storage adapter for KycUpload.
 *
 * Uploads documents to a Supabase Storage bucket.
 * Files are stored at: `{userId}/{docType}/{timestamp}_{filename}`
 *
 * @param client     — your initialized SupabaseClient
 * @param bucket     — the storage bucket name (default: "kyc-documents")
 * @param userId     — the authenticated user's ID (used as folder prefix)
 *
 * @example
 * import { createClient } from "@supabase/supabase-js"
 * import { createSupabaseKycAdapter } from "@/components/daomey/kyc-upload-supabase"
 *
 * <KycUpload adapter={createSupabaseKycAdapter(supabase, "kyc-documents", user.id)} />
 */
export function createSupabaseKycAdapter(
  client: SupabaseClient,
  bucket: string = "kyc-documents",
  userId: string,
): KycUploadAdapter {
  return {
    async upload(file: File, docType: KycDocumentType, onProgress?: (p: number) => void) {
      // Supabase JS v2 does not expose upload progress natively.
      // We simulate progress at start/end for UX feedback.
      onProgress?.(10)

      const ext = file.name.split(".").pop() ?? "bin"
      const path = `${userId}/${docType}/${Date.now()}_${file.name.replace(/\s/g, "_")}.${ext}`

      const { data, error } = await client.storage
        .from(bucket)
        .upload(path, file, {
          cacheControl: "3600",
          upsert: false,
          contentType: file.type,
        })

      if (error) return { url: "", error: error.message }

      onProgress?.(90)

      const { data: urlData } = client.storage.from(bucket).getPublicUrl(data.path)
      onProgress?.(100)

      return { url: urlData.publicUrl, path: data.path }
    },
  }
}
