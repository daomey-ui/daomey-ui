"use client"

import * as React from "react"

export interface OtpInputProps {
  /** Number of digits. Default: 6 */
  length?: number
  /** Controlled value */
  value: string
  /** Called whenever value changes */
  onChange: (value: string) => void
  /** Disable all inputs */
  disabled?: boolean
  /** Accessible label for assistive tech */
  "aria-label"?: string
  /** Additional CSS class */
  className?: string
}

/**
 * OtpInput — an accessible, single-responsibility OTP entry field.
 *
 * Each digit gets its own focusable cell. Arrow keys, Backspace, and
 * paste (full code paste) are all handled.
 *
 * No backend adapter required — this is a pure display component.
 */
export function OtpInput({
  length = 6,
  value,
  onChange,
  disabled = false,
  "aria-label": ariaLabel = "One-time password",
  className,
}: OtpInputProps) {
  const inputRefs = React.useRef<Array<HTMLInputElement | null>>([])

  const cells = Array.from({ length }, (_, i) => value[i] ?? "")

  const handleChange = (index: number, raw: string) => {
    // Handle full paste
    if (raw.length > 1) {
      const digits = raw.replace(/\D/g, "").slice(0, length)
      onChange(digits)
      const next = Math.min(digits.length, length - 1)
      inputRefs.current[next]?.focus()
      return
    }

    const digit = raw.replace(/\D/g, "")
    const newValue = value.split("")
    newValue[index] = digit
    const joined = newValue.join("").slice(0, length)
    onChange(joined)

    if (digit && index < length - 1) {
      inputRefs.current[index + 1]?.focus()
    }
  }

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace") {
      if (value[index]) {
        const chars = value.split("")
        chars[index] = ""
        onChange(chars.join(""))
      } else if (index > 0) {
        inputRefs.current[index - 1]?.focus()
        const chars = value.split("")
        chars[index - 1] = ""
        onChange(chars.join(""))
      }
    } else if (e.key === "ArrowLeft" && index > 0) {
      inputRefs.current[index - 1]?.focus()
    } else if (e.key === "ArrowRight" && index < length - 1) {
      inputRefs.current[index + 1]?.focus()
    }
  }

  return (
    <div
      className={`daomey-otp ${className ?? ""}`}
      role="group"
      aria-label={ariaLabel}
    >
      {cells.map((cell, i) => (
        <input
          key={i}
          ref={(el) => { inputRefs.current[i] = el }}
          type="text"
          inputMode="numeric"
          pattern="[0-9]*"
          maxLength={length} // allows full paste on first cell
          value={cell}
          onChange={(e) => handleChange(i, e.target.value)}
          onKeyDown={(e) => handleKeyDown(i, e)}
          onFocus={(e) => e.target.select()}
          disabled={disabled}
          aria-label={`Digit ${i + 1} of ${length}`}
          className="daomey-otp__cell"
          autoComplete={i === 0 ? "one-time-code" : "off"}
        />
      ))}
    </div>
  )
}
