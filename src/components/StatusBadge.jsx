const STYLES = {
  loading: ['bg-amber-400', 'Checking server…'],
  online: ['bg-emerald-400', 'Online'],
  offline: ['bg-red-500', 'Offline'],
  error: ['bg-zinc-400', 'Status unavailable'],
}

export default function StatusBadge({ state, data }) {
  const [color, label] = STYLES[state]
  const count = state === 'online' && data?.players?.online != null ? ` · ${data.players.online} playing` : ''
  return (
    <a href="#status" className="glass inline-flex items-center gap-2.5 !rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-widest">
      <span className="relative flex size-2.5" aria-hidden="true">
        <span className={`absolute inset-0 animate-ping rounded-full opacity-75 ${color}`} />
        <span className={`relative size-2.5 rounded-full ${color}`} />
      </span>
      {label}{count}
    </a>
  )
}
