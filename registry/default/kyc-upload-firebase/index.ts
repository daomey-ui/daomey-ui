import {
  type FirebaseStorage,
  ref,
  uploadBytesResumable,
  getDownloadURL,
} from "firebase/storage"
import type { KycUploadAdapter, KycDocumentType } from "@/registry/default/kyc-upload/adapter.types"

/**
 * Creates a Firebase Storage adapter for KycUpload.
 *
 * Uses Firebase Storage's resumable upload with real-time progress callbacks.
 * Files are stored at: `kyc/{userId}/{docType}/{timestamp}_{filename}`
 *
 * @param storage  — your initialized FirebaseStorage instance
 * @param userId   — the authenticated user's UID
 *
 * @example
 * import { getStorage } from "firebase/storage"
 * import { createFirebaseKycAdapter } from "@/components/daomey/kyc-upload-firebase"
 *
 * const storage = getStorage(app)
 * <KycUpload adapter={createFirebaseKycAdapter(storage, user.uid)} />
 */
export function createFirebaseKycAdapter(
  storage: FirebaseStorage,
  userId: string,
): KycUploadAdapter {
  return {
    upload(file: File, docType: KycDocumentType, onProgress?: (p: number) => void) {
      return new Promise((resolve) => {
        const path = `kyc/${userId}/${docType}/${Date.now()}_${file.name.replace(/\s/g, "_")}`
        const storageRef = ref(storage, path)
        const task = uploadBytesResumable(storageRef, file, { contentType: file.type })

        task.on(
          "state_changed",
          (snapshot) => {
            const percent = Math.round(
              (snapshot.bytesTransferred / snapshot.totalBytes) * 100,
            )
            onProgress?.(percent)
          },
          (error) => {
            resolve({ url: "", path, error: error.message })
          },
          async () => {
            const url = await getDownloadURL(task.snapshot.ref)
            resolve({ url, path })
          },
        )
      })
    },
  }
}
