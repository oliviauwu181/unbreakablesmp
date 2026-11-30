import { Vote } from 'lucide-react'
import { VOTE_KEY } from '../config/keys'

// The whole card is clickable; the button inside is the keyboard-accessible control.
export default function VoteKeyCard({ onOpen }) {
  const { name, color, description } = VOTE_KEY
  return (
    <article onClick={onOpen} className="glass rank-card mt-5 flex cursor-pointer flex-col items-center gap-4 !border-2 !border-dashed p-6 text-center sm:flex-row sm:text-left" style={{ '--rank': color }}>
      <img src="/images/keys/vote.svg" alt="" width="96" height="96" loading="lazy" className="size-24 animate-float" />
      <div className="flex-1">
        <span className="rounded-full border border-(--rank) px-3 py-1 text-[11px] font-bold tracking-widest text-(--rank)">VOTING · NOT FOR SALE</span>
        <h3 className="mt-3 font-display text-2xl font-black tracking-wide text-(--rank)">{name}</h3>
        <p className="mt-1 text-sm text-zinc-300">{description}</p>
      </div>
      <button type="button" className="btn rank-btn w-full sm:w-auto" aria-haspopup="dialog">
        <Vote className="size-4" aria-hidden="true" /> View Vote Links
      </button>
    </article>
  )
}
