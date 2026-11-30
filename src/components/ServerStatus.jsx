import { RefreshCw, Server, Users, Wifi, WifiOff } from 'lucide-react'
import Section from './Section'

const HEADLINE = {
  loading: ['CHECKING…', 'text-amber-300'],
  online: ['ONLINE', 'text-emerald-400'],
  offline: ['OFFLINE', 'text-red-400'],
  error: ['UNAVAILABLE', 'text-zinc-300'],
}

function Stat({ icon: Icon, label, value, color = 'text-white', loading }) {
  return (
    <div className="glass p-6 text-center">
      <Icon className="mx-auto size-7 text-emerald-400" aria-hidden="true" />
      <p className="mt-3 text-xs uppercase tracking-widest text-zinc-400">{label}</p>
      {loading
        ? <div className="mx-auto mt-3 h-7 w-24 animate-pulse rounded bg-white/10" />
        : <p className={`mt-2 break-words text-2xl font-bold ${color}`}>{value}</p>}
    </div>
  )
}

export default function ServerStatus({ status }) {
  const { state, data, checkedAt, refreshing, refresh } = status
  const online = state === 'online'
  const loading = state === 'loading'
  const [headline, color] = HEADLINE[state]
  const players = online ? data.players : null
  const list = players?.list ?? []

  return (
    <Section id="status" eyebrow="Live from mcstatus.io" title="SERVER STATUS">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4" aria-busy={loading}>
        <Stat icon={online ? Wifi : WifiOff} label="Status" value={headline} color={color} loading={loading} />
        <Stat icon={Users} label="Players online" value={players?.online ?? '—'} loading={loading} />
        <Stat icon={Users} label="Max slots" value={players?.max ?? '—'} loading={loading} />
        <Stat icon={Server} label="Version" value={(online && data.version?.name_clean) || '—'} loading={loading} />
      </div>

      {state === 'error' && (
        <p role="alert" className="glass mt-4 p-4 text-center text-zinc-300">
          We couldn't reach the status service, so we don't know whether the server is up. Retrying automatically.
        </p>
      )}
      {state === 'offline' && (
        <p className="glass mt-4 p-4 text-center text-zinc-300">The server is currently offline. Check Discord for updates.</p>
      )}
      {online && (
        <div className="glass mt-4 p-6">
          <h3 className="text-sm font-bold uppercase tracking-widest">Who's playing</h3>
          {list.length > 0 ? (
            <ul className="mt-4 flex max-h-48 flex-wrap gap-2 overflow-y-auto">
              {list.map((p, i) => (
                <li key={p.uuid || i} className="rounded-lg border border-white/10 bg-black/40 px-3 py-1.5 text-sm">{p.name_clean}</li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 text-zinc-400">
              {players?.online === 0 ? 'No one is online right now. Be the first to join.' : 'The server does not share its player list.'}
            </p>
          )}
        </div>
      )}

      <div className="mt-6 flex flex-col items-center gap-3 text-sm text-zinc-400 sm:flex-row sm:justify-center">
        <span>{checkedAt ? `Last checked ${checkedAt.toLocaleTimeString()}` : 'Contacting server…'} · refreshes every 30s</span>
        <button type="button" onClick={refresh} disabled={refreshing} className="btn btn-ghost !px-4 !py-2">
          <RefreshCw className={`size-4 ${refreshing ? 'animate-spin' : ''}`} aria-hidden="true" /> Refresh
        </button>
      </div>
    </Section>
  )
}
