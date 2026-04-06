"use client"

import { useCallback, useRef, useState } from "react"

export interface UseRetryOptions {
  /** Maximum number of attempts (including the first). Default: 4 */
  maxAttempts?: number
  /** Base delay in ms before the first retry. Default: 1000 */
  baseDelay?: number
  /** Backoff multiplier. Default: 2 (exponential) */
  multiplier?: number
  /** Maximum delay cap in ms. Default: 30_000 */
  maxDelay?: number
  /** Jitter factor 0–1 to randomize delay. Default: 0.2 */
  jitter?: number
}

export interface UseRetryResult<T> {
  /** Execute the async action with retry logic */
  execute: (fn: () => Promise<T>) => Promise<T>
  /** Current attempt number (0 = idle) */
  attempt: number
  /** Whether a retry is in progress */
  isRetrying: boolean
  /** Reset attempt counter */
  reset: () => void
}

/**
 * React hook that wraps an async function with exponential backoff retry logic.
 * Uses jitter to avoid thundering herd problems in low-connectivity environments.
 *
 * @example
 * const { execute, isRetrying, attempt } = useRetry({ maxAttempts: 4 })
 * await execute(() => adapter.sendOtp(phone))
 */
export function useRetry<T = unknown>(
  options: UseRetryOptions = {},
): UseRetryResult<T> {
  const {
    maxAttempts = 4,
    baseDelay = 1000,
    multiplier = 2,
    maxDelay = 30_000,
    jitter = 0.2,
  } = options

  const [attempt, setAttempt] = useState(0)
  const [isRetrying, setIsRetrying] = useState(false)
  const abortRef = useRef(false)

  const reset = useCallback(() => {
    setAttempt(0)
    setIsRetrying(false)
    abortRef.current = false
  }, [])

  const execute = useCallback(
    async (fn: () => Promise<T>): Promise<T> => {
      abortRef.current = false
      setAttempt(0)

      for (let i = 0; i < maxAttempts; i++) {
        if (abortRef.current) throw new Error("Retry aborted")

        setAttempt(i + 1)

        try {
          const result = await fn()
          setIsRetrying(false)
          return result
        } catch (err) {
          if (i === maxAttempts - 1) {
            setIsRetrying(false)
            throw err
          }

          setIsRetrying(true)
          const raw = baseDelay * Math.pow(multiplier, i)
          const capped = Math.min(raw, maxDelay)
          const jitterMs = capped * jitter * Math.random()
          await new Promise((resolve) =>
            setTimeout(resolve, Math.round(capped + jitterMs)),
          )
        }
      }

      // Unreachable — TypeScript needs this
      throw new Error("Max retry attempts exceeded")
    },
    [maxAttempts, baseDelay, multiplier, maxDelay, jitter],
  )

  return { execute, attempt, isRetrying, reset }
}
