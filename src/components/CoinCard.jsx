import { ShoppingCart } from 'lucide-react'
import { formatCoinPrice } from '../config/coins'
import { isPlaceholder } from '../links'
import ExternalButton from './ExternalButton'

export default function CoinCard({ pack }) {
  const { name, coins, price, color, badge, image, url } = pack
  return (
    <article className="glass rank-card relative flex w-full flex-col overflow-hidden p-5 text-center" style={{ '--rank': color }}>
      <div className="rank-banner -mx-5 -mt-5 flex flex-col items-center px-3 pb-4 pt-4">
        <p className="min-h-6">
          {badge && <span className="rounded-full bg-(--rank) px-3 py-1 text-[10px] font-bold tracking-wider text-black">{badge}</span>}
        </p>
        <img src={image} alt="" width="96" height="96" loading="lazy" className="mt-2 size-24 object-contain" />
      </div>
      <h3 className="mt-4 font-display text-lg font-black tracking-wide text-(--rank)">{name}</h3>
      <p className="mt-2 text-4xl font-bold">{coins}</p>
      <p className="text-xs uppercase tracking-widest text-zinc-400">Coins</p>
      <p className="mt-4 text-2xl font-bold text-(--rank)">{formatCoinPrice(price)}</p>
      <ExternalButton url={url} className="btn rank-btn mt-4 w-full !px-3" aria-label={`Buy ${name} coin package`}>
        <ShoppingCart className="size-4" aria-hidden="true" /> Buy
      </ExternalButton>
      {isPlaceholder(url) && <p className="mt-2 text-xs text-zinc-500">Placeholder link</p>}
    </article>
  )
}
