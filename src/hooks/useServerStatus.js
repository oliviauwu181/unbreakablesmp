import { useCallback, useEffect, useRef, useState } from 'react'
import { SITE } from '../config/site'

const ENDPOINT = `https://api.mcstatus.io/v2/status/java/${SITE.serverIp}`
const TIMEOUT_MS = 10_000

// state: 'loading' | 'online' | 'offline' | 'error'
// 'offline' = the API says the server is down. 'error' = we couldn't ask.
export function useServerStatus() {
  const [status, setStatus] = useState({ state: 'loading', data: null, checkedAt: null })
  const [refreshing, setRefreshing] = useState(false)
  const inFlight = useRef(null)

  const refresh = useCallback(async () => {
    if (inFlight.current) return
    const controller = new AbortController()
    inFlight.current = controller
    const timeout = setTimeout(() => controller.abort(), TIMEOUT_MS)
    setRefreshing(true)
    try {
      const res = await fetch(ENDPOINT, { signal: controller.signal })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const data = await res.json()
      if (typeof data.online !== 'boolean') throw new Error('Unexpected response')
      if (inFlight.current === controller) {
        setStatus({ state: data.online ? 'online' : 'offline', data, checkedAt: new Date() })
      }
    } catch {
      // Drop old numbers on failure so stale counts are never shown as live.
      if (inFlight.current === controller) {
        setStatus({ state: 'error', data: null, checkedAt: new Date() })
      }
    } finally {
      clearTimeout(timeout)
      if (inFlight.current === controller) {
        inFlight.current = null
        setRefreshing(false)
      }
    }
  }, [])

  useEffect(() => {
    refresh()
    const interval = setInterval(refresh, SITE.statusRefreshMs)
    return () => {
      clearInterval(interval)
      inFlight.current?.abort()
      inFlight.current = null
    }
  }, [refresh])

  return { ...status, refreshing, refresh }
}
