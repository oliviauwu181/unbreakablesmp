import { ShoppingCart } from 'lucide-react'
import { formatPrice } from '../config/currency'
import { isPlaceholder } from '../links'
import ExternalButton from './ExternalButton'

export default function KeyCard({ item }) {
  const { id, name, price, color, description, url } = item
  return (
    <article className="glass rank-card relative flex flex-col overflow-hidden p-6 text-center" style={{ '--rank': color }}>
      <div className="rank-banner -mx-6 -mt-6 flex justify-center px-6 py-6">
        <img src={`/images/keys/${id}.svg`} alt="" width="96" height="96" loading="lazy" className="size-24" />
      </div>
      <h3 className="mt-5 font-display text-xl font-black tracking-wide text-(--rank)">{name}</h3>
      <p className="mt-2 flex-1 text-sm text-zinc-300">{description}</p>
      <p className="mt-4 text-3xl font-bold">{formatPrice(price)}</p>
      <ExternalButton url={url} className="btn rank-btn mt-4 w-full" aria-label={`Buy ${name}`}>
        <ShoppingCart className="size-4" aria-hidden="true" /> Buy
      </ExternalButton>
      {isPlaceholder(url) && <p className="mt-2 text-xs text-zinc-500">Placeholder link</p>}
    </article>
  )
}
