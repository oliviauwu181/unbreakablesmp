import { useEffect, useRef } from 'react'
import { ExternalLink, X } from 'lucide-react'
import { VOTE_KEY } from '../config/keys'
import { isPlaceholder } from '../links'
import ExternalButton from './ExternalButton'

export default function VoteKeyModal({ open, onClose }) {
  const ref = useRef(null)

  useEffect(() => {
    const dialog = ref.current
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  return (
    <dialog ref={ref} onClose={onClose} onClick={(e) => e.target === ref.current && onClose()} aria-labelledby="vote-key-title" className="m-auto max-h-[85svh] w-[min(92vw,28rem)] overflow-y-auto rounded-2xl border border-pink-400/40 bg-ink text-white backdrop:bg-black/80">
      <div className="p-5 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <h2 id="vote-key-title" className="font-display text-xl font-extrabold" style={{ color: VOTE_KEY.color }}>{VOTE_KEY.name} · Vote Links</h2>
          <button type="button" onClick={onClose} aria-label="Close" className="rounded-lg p-1 hover:bg-white/10">
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>
        <ul className="mt-5 space-y-3">
          {VOTE_KEY.links.map(({ id, name, url }) => (
            <li key={id}>
              <ExternalButton url={url} className="btn btn-ghost w-full !justify-between !px-4">
                <span className="text-left">
                  {name}
                  {isPlaceholder(url) && <span className="block text-xs font-normal text-zinc-400">Placeholder link</span>}
                </span>
                <ExternalLink className="size-4 shrink-0" aria-hidden="true" />
              </ExternalButton>
            </li>
          ))}
        </ul>
        {VOTE_KEY.links.length === 0 && <p className="mt-4 text-zinc-400">No voting sites are set up yet.</p>}
      </div>
    </dialog>
  )
}
