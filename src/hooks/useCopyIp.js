import { useCallback, useEffect, useRef, useState } from 'react'
import { SITE } from '../config/site'
import { useToast } from '../context/ToastContext'

// Fallback for browsers/contexts without the async Clipboard API.
function legacyCopy(text) {
  const area = document.createElement('textarea')
  area.value = text
  area.setAttribute('readonly', '')
  area.style.position = 'fixed'
  area.style.opacity = '0'
  document.body.appendChild(area)
  area.select()
  const ok = document.execCommand('copy')
  area.remove()
  return ok
}

export function useCopyIp() {
  const toast = useToast()
  const [copied, setCopied] = useState(false)
  const timer = useRef()
  useEffect(() => () => clearTimeout(timer.current), [])

  const copy = useCallback(async () => {
    let ok = false
    try {
      await navigator.clipboard.writeText(SITE.serverIp)
      ok = true
    } catch {
      ok = legacyCopy(SITE.serverIp)
    }
    if (!ok) {
      toast(`Couldn't copy. Server IP: ${SITE.serverIp}`, 'error')
      return false
    }
    toast('Server IP copied to clipboard')
    setCopied(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setCopied(false), 2000)
    return true
  }, [toast])

  return { copy, copied }
}
