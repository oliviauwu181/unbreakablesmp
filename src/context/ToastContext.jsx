import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import { CheckCircle2, Info, TriangleAlert } from 'lucide-react'

const ToastContext = createContext(() => {})
export const useToast = () => useContext(ToastContext)

const ICONS = { success: CheckCircle2, info: Info, error: TriangleAlert }

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])
  const nextId = useRef(0)

  const region = useRef(null)

  useEffect(() => {
    const el = region.current
    if (!toasts.length || !el.showPopover) return
    if (el.matches(':popover-open')) el.hidePopover()
    el.showPopover()
  }, [toasts])

  const push = useCallback((message, type = 'success') => {
    const id = ++nextId.current
    setToasts((list) => [...list.slice(-2), { id, message, type }])
    setTimeout(() => setToasts((list) => list.filter((t) => t.id !== id)), 3500)
  }, [])

  return (
    <ToastContext.Provider value={push}>
      {children}
      <div ref={region} popover="manual" role="status" aria-live="polite" className="pointer-events-none fixed inset-x-4 top-auto bottom-4 z-[70] m-0 h-auto w-auto overflow-visible border-0 bg-transparent p-0 text-white flex flex-col items-center gap-2 sm:left-auto sm:items-end">
        {toasts.map(({ id, message, type }) => {
          const Icon = ICONS[type]
          return (
            <div key={id} className="glass toast-in flex max-w-sm items-center gap-3 !bg-black/90 px-4 py-3 text-sm font-medium">
              <Icon className={`size-5 shrink-0 ${type === 'error' ? 'text-red-400' : 'text-emerald-400'}`} aria-hidden="true" />
              {message}
            </div>
          )
        })}
      </div>
    </ToastContext.Provider>
  )
}
