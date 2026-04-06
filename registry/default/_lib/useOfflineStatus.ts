"use client"

import { useCallback, useEffect, useState } from "react"

/**
 * React hook that tracks the browser's online/offline network status.
 * Returns `true` when online, `false` when offline.
 *
 * Designed for African SaaS where connectivity is unreliable.
 * Components should use this to show offline states and queue actions.
 *
 * @example
 * const isOnline = useOfflineStatus()
 * if (!isOnline) return <OfflineBanner />
 */
export function useOfflineStatus(): boolean {
  const [isOnline, setIsOnline] = useState<boolean>(
    typeof navigator !== "undefined" ? navigator.onLine : true,
  )

  const handleOnline = useCallback(() => setIsOnline(true), [])
  const handleOffline = useCallback(() => setIsOnline(false), [])

  useEffect(() => {
    window.addEventListener("online", handleOnline)
    window.addEventListener("offline", handleOffline)

    return () => {
      window.removeEventListener("online", handleOnline)
      window.removeEventListener("offline", handleOffline)
    }
  }, [handleOnline, handleOffline])

  return isOnline
}
