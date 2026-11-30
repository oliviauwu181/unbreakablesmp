import { useEffect, useRef } from 'react'
import { MessagesSquare, X } from 'lucide-react'
import { SITE } from '../config/site'
import { isPlaceholder } from '../links'
import ExternalButton from './ExternalButton'

const SEEN_KEY = 'unbreakable:purchase-notice-seen'

// Storage can be blocked (privacy settings); the popup must still work.
const wasSeen = () => {
  try { return sessionStorage.getItem(SEEN_KEY) === '1' } catch { return false }
}
const markSeen = () => {
  try { sessionStorage.setItem(SEEN_KEY, '1') } catch { /* shows again next load */ }
}

// Shown once per browser session, until the visitor closes it or joins Discord.
export default function PurchaseNotice() {
  const ref = useRef(null)
  const close = () => ref.current.close()

  useEffect(() => {
    if (!wasSeen() && !ref.current.open) ref.current.showModal()
  }, [])

  return (
    <dialog ref={ref} onClose={markSeen} aria-labelledby="notice-title" aria-describedby="notice-text" className="m-auto max-h-[90svh] w-[min(92vw,30rem)] overflow-y-auto rounded-2xl border border-emerald-400/40 bg-ink/85 text-center text-white shadow-[0_0_60px_rgba(16,185,129,0.35)] backdrop-blur-xl backdrop:bg-black/70 backdrop:backdrop-blur-sm open:animate-rise">
      <div className="relative p-6 sm:p-8">
        <button type="button" onClick={close} aria-label="Dismiss notice" className="absolute right-3 top-3 rounded-lg p-1 text-zinc-400 hover:bg-white/10 hover:text-white">
          <X className="size-5" aria-hidden="true" />
        </button>
        <div className="mx-auto grid size-16 place-items-center rounded-2xl border border-emerald-400/40 bg-emerald-500/10 shadow-[0_0_24px_rgba(52,211,153,0.35)]">
          <MessagesSquare className="size-8 text-emerald-400" aria-hidden="true" />
        </div>
        <h2 id="notice-title" className="mt-5 font-display text-2xl font-extrabold tracking-wide">PURCHASE NOTICE</h2>
        <p id="notice-text" className="mt-4 leading-relaxed text-zinc-300">
          Want to purchase any Rank, Coins or Keys? All purchases are handled through our Discord server. We do not accept payments directly through this website. Join our Discord and contact our staff to complete your purchase.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          {/* A real invite also closes the popup; a placeholder keeps it open. */}
          <div className="flex-1" onClick={() => !isPlaceholder(SITE.discordUrl) && close()}>
            <ExternalButton url={SITE.discordUrl} className="btn btn-primary w-full">
              <MessagesSquare className="size-4" aria-hidden="true" /> JOIN DISCORD
            </ExternalButton>
          </div>
          <button type="button" onClick={close} className="btn btn-ghost flex-1">CLOSE</button>
        </div>
      </div>
    </dialog>
  )
}
