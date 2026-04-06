"use client"

import * as React from "react"
import { useTranslation } from "@/registry/default/_lib/useTranslation"
import { useOfflineStatus } from "@/registry/default/_lib/useOfflineStatus"
import type { KycUploadAdapter, KycDocumentType } from "./adapter.types"
import type { Locale } from "@/registry/default/_lib/i18n"

// ─── Translations ─────────────────────────────────────────────────────────────

const TRANSLATIONS = {
  title: { en: "Upload Document", fr: "Téléverser un document" },
  select_type: { en: "Document type", fr: "Type de document" },
  choose_file: { en: "Choose file", fr: "Choisir un fichier" },
  drop_hint: { en: "or drag and drop", fr: "ou glisser-déposer" },
  file_types: { en: "PNG, JPG or PDF up to 10 MB", fr: "PNG, JPG ou PDF jusqu'à 10 Mo" },
  upload: { en: "Upload", fr: "Téléverser" },
  uploading: { en: "Uploading…", fr: "Téléversement…" },
  success: { en: "Document uploaded successfully", fr: "Document téléversé avec succès" },
  error_type: { en: "Please select a document type", fr: "Veuillez sélectionner un type de document" },
  error_file: { en: "Please select a file", fr: "Veuillez sélectionner un fichier" },
  error_size: { en: "File exceeds 10 MB limit", fr: "Le fichier dépasse la limite de 10 Mo" },
  error_upload: { en: "Upload failed. Please try again.", fr: "Échec du téléversement. Réessayez." },
  offline: { en: "You are offline. Upload will resume when connected.", fr: "Vous êtes hors ligne. Le téléversement reprendra dès la reconnexion." },
  national_id: { en: "National ID", fr: "Carte nationale d'identité" },
  passport: { en: "Passport", fr: "Passeport" },
  drivers_license: { en: "Driver's license", fr: "Permis de conduire" },
  residence_permit: { en: "Residence permit", fr: "Titre de séjour" },
  utility_bill: { en: "Utility bill", fr: "Facture de service public" },
  selfie: { en: "Selfie with ID", fr: "Selfie avec pièce d'identité" },
}

const DOC_TYPES: KycDocumentType[] = [
  "national_id",
  "passport",
  "drivers_license",
  "residence_permit",
  "utility_bill",
  "selfie",
]

const MAX_BYTES = 10 * 1024 * 1024 // 10 MB

// ─── Types ────────────────────────────────────────────────────────────────────

export interface KycUploadProps {
  adapter: KycUploadAdapter
  onSuccess?: (url: string, path?: string) => void
  locale?: Locale
  className?: string
}

// ─── Component ────────────────────────────────────────────────────────────────

export function KycUpload({
  adapter,
  onSuccess,
  locale = "en",
  className,
}: KycUploadProps) {
  const { translate } = useTranslation(locale, TRANSLATIONS)
  const isOnline = useOfflineStatus()

  const [docType, setDocType] = React.useState<KycDocumentType | "">("")
  const [file, setFile] = React.useState<File | null>(null)
  const [progress, setProgress] = React.useState<number>(0)
  const [status, setStatus] = React.useState<"idle" | "uploading" | "done" | "error">("idle")
  const [error, setError] = React.useState<string | null>(null)
  const [isDragging, setIsDragging] = React.useState(false)
  const fileInputRef = React.useRef<HTMLInputElement>(null)

  const handleFileSelect = (selected: File | null) => {
    if (!selected) return
    if (selected.size > MAX_BYTES) { setError(translate("error_size")); return }
    setFile(selected)
    setError(null)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    handleFileSelect(e.dataTransfer.files[0] ?? null)
  }

  const handleUpload = async () => {
    if (!docType) { setError(translate("error_type")); return }
    if (!file) { setError(translate("error_file")); return }
    setError(null)
    setStatus("uploading")
    setProgress(0)
    try {
      const result = await adapter.upload(file, docType, setProgress)
      if (result.error) {
        setStatus("error")
        setError(result.error)
      } else {
        setStatus("done")
        setProgress(100)
        onSuccess?.(result.url, result.path)
      }
    } catch {
      setStatus("error")
      setError(translate("error_upload"))
    }
  }

  return (
    <div className={`daomey-kyc ${className ?? ""}`} data-status={status}>
      {!isOnline && (
        <div role="alert" className="daomey-kyc__offline">⚠ {translate("offline")}</div>
      )}

      {/* Document type selector */}
      <label className="daomey-kyc__label" htmlFor="daomey-kyc-type">
        {translate("select_type")}
      </label>
      <select
        id="daomey-kyc-type"
        className="daomey-kyc__select"
        value={docType}
        onChange={(e) => setDocType(e.target.value as KycDocumentType)}
        disabled={status === "uploading"}
      >
        <option value="">—</option>
        {DOC_TYPES.map((t) => (
          <option key={t} value={t}>{translate(t)}</option>
        ))}
      </select>

      {/* Drop zone */}
      <div
        className={`daomey-kyc__dropzone ${isDragging ? "daomey-kyc__dropzone--dragging" : ""}`}
        onDragOver={(e) => { e.preventDefault(); setIsDragging(true) }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        role="button"
        tabIndex={0}
        aria-label={translate("choose_file")}
        onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") fileInputRef.current?.click() }}
      >
        <input
          ref={fileInputRef}
          type="file"
          className="daomey-kyc__file-input"
          accept=".jpg,.jpeg,.png,.pdf"
          onChange={(e) => handleFileSelect(e.target.files?.[0] ?? null)}
          disabled={status === "uploading"}
          aria-hidden
        />
        {file ? (
          <p className="daomey-kyc__file-name">{file.name}</p>
        ) : (
          <>
            <p className="daomey-kyc__choose">{translate("choose_file")}</p>
            <p className="daomey-kyc__drop-hint">{translate("drop_hint")}</p>
            <p className="daomey-kyc__file-types">{translate("file_types")}</p>
          </>
        )}
      </div>

      {error && <p className="daomey-kyc__error" role="alert">{error}</p>}

      {/* Progress bar */}
      {status === "uploading" && (
        <div className="daomey-kyc__progress" role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}>
          <div className="daomey-kyc__progress-fill" style={{ width: `${progress}%` }} />
        </div>
      )}

      {status === "done" && (
        <p className="daomey-kyc__success" role="status">✓ {translate("success")}</p>
      )}

      {status !== "done" && (
        <button
          className="daomey-kyc__btn"
          onClick={handleUpload}
          disabled={status === "uploading" || !isOnline}
        >
          {status === "uploading" ? translate("uploading") : translate("upload")}
        </button>
      )}
    </div>
  )
}
