import { useState } from 'react'
import { Coins, Crown, KeyRound } from 'lucide-react'
import { STORE_CATEGORIES } from '../config/store'
import Section from './Section'
import RankList from './RankList'
import CoinList from './CoinList'
import KeyList from './KeyList'

const ICONS = { ranks: Crown, coins: Coins, keys: KeyRound }
const PANELS = { ranks: RankList, coins: CoinList, keys: KeyList }

export default function Store() {
  const [active, setActive] = useState(STORE_CATEGORIES[0].id)

  const Panel = PANELS[active]

  // Left/right arrows move between tabs.
  const onKeyDown = (e) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key]
    if (!step) return
    e.preventDefault()
    const index = STORE_CATEGORIES.findIndex((c) => c.id === active)
    const next = STORE_CATEGORIES[(index + step + STORE_CATEGORIES.length) % STORE_CATEGORIES.length]
    setActive(next.id)
    document.getElementById(`tab-${next.id}`).focus()
  }

  return (
    <Section id="store" eyebrow="Server store" title="THE ARMORY" intro="All purchases are handled through our Discord server.">
      <div role="tablist" aria-label="Store categories" onKeyDown={onKeyDown} className="glass mx-auto mb-8 flex w-full max-w-md gap-1 p-1.5">
        {STORE_CATEGORIES.map(({ id, label }) => {
          const Icon = ICONS[id]
          const selected = id === active
          return (
            <button key={id} id={`tab-${id}`} type="button" role="tab" aria-selected={selected} aria-controls="store-panel" tabIndex={selected ? 0 : -1} onClick={() => setActive(id)} className={`flex flex-1 items-center justify-center gap-2 rounded-xl px-2 py-2.5 text-sm font-bold transition ${selected ? 'bg-emerald-400 text-black shadow-[0_0_20px_rgba(52,211,153,0.5)]' : 'text-zinc-300 hover:bg-white/10'}`}>
              {Icon && <Icon className="size-4" aria-hidden="true" />}
              {label}
            </button>
          )
        })}
      </div>
      <div id="store-panel" role="tabpanel" aria-labelledby={`tab-${active}`} key={active} className="animate-rise">
        <Panel />
      </div>
    </Section>
  )
}
