import { House, Package, ShoppingCart } from 'lucide-react'
import { formatPrice } from '../config/currency'
import { isPlaceholder } from '../links'
import ExternalButton from './ExternalButton'

export default function RankCard({ rank }) {
  const { id, name, price, color, prefix, homes, kit, description, commands, url } = rank
  return (
    <article className="glass rank-card relative flex flex-col overflow-hidden p-6" style={{ '--rank': color }}>
      <div className="rank-banner -mx-6 -mt-6 flex flex-col items-center px-6 pb-4 pt-6">
        <img src={`/images/ranks/${id}.svg`} alt="" width="80" height="80" loading="lazy" className="size-20" />
        <h3 className="mt-3 font-display text-3xl font-black tracking-wider text-(--rank)">{name}</h3>
        <p className="mt-1 text-3xl font-bold">{formatPrice(price)}</p>
      </div>
      <p className="mt-4 text-center text-sm text-zinc-300">{description}</p>

      <dl className="mt-5 space-y-2 text-sm">
        <div className="rank-row">
          <dt>Prefix</dt>
          <dd className="font-mono font-bold text-(--rank)">[{prefix}]</dd>
        </div>
        <div className="rank-row">
          <dt><House className="size-4" aria-hidden="true" /> Homes</dt>
          <dd className="font-semibold">{homes}</dd>
        </div>
        <div className="rank-row">
          <dt><Package className="size-4" aria-hidden="true" /> Kit</dt>
          <dd className="font-semibold">{kit}</dd>
        </div>
      </dl>

      <h4 className="mt-5 text-xs font-bold uppercase tracking-widest text-zinc-400">Commands ({commands.length})</h4>
      <ul className="mt-3 flex flex-1 flex-wrap content-start gap-2">
        {commands.map((command) => (
          <li key={command} className="rounded-md border border-white/10 bg-black/50 px-2 py-1 font-mono text-xs">{command}</li>
        ))}
      </ul>

      <ExternalButton url={url} className="btn rank-btn mt-6 w-full" aria-label={`Buy ${name} rank`}>
        <ShoppingCart className="size-4" aria-hidden="true" /> Buy {name}
      </ExternalButton>
      {isPlaceholder(url) && <p className="mt-2 text-center text-xs text-zinc-500">Placeholder link</p>}
    </article>
  )
}
