import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'
import { SITE } from '../config/site'
import CopyIpButton from './CopyIpButton'

// Browsers can't launch Minecraft Java, so "Join" shows how to connect.
export default function JoinModal({ open, onClose }) {
  const ref = useRef(null)

  useEffect(() => {
    const dialog = ref.current
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  return (
    <dialog ref={ref} onClose={onClose} onClick={(e) => e.target === ref.current && onClose()} aria-labelledby="join-title" className="m-auto w-[min(92vw,28rem)] rounded-2xl border border-emerald-400/30 bg-ink text-white backdrop:bg-black/80">
      <div className="p-6">
        <div className="flex items-start justify-between gap-4">
          <h2 id="join-title" className="font-display text-xl font-extrabold">How to join</h2>
          <button type="button" onClick={onClose} aria-label="Close" className="rounded-lg p-1 hover:bg-white/10">
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>
        <ol className="mt-4 list-decimal space-y-2 pl-5 text-zinc-300">
          <li>Open Minecraft: Java Edition.</li>
          <li>Choose <strong>Multiplayer</strong>, then <strong>Add Server</strong>.</li>
          <li>Paste the address below, save and join.</li>
        </ol>
        <p className="mt-4 break-all rounded-lg bg-white/5 p-3 text-center font-mono font-bold">{SITE.serverIp}</p>
        <CopyIpButton className="btn btn-primary mt-4 w-full" />
      </div>
    </dialog>
  )
}
