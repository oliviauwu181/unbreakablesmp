import { Check, ChevronDown, Minus } from 'lucide-react'
import { formatPrice } from '../config/currency'
import { RANKS } from '../config/ranks'

const DETAILS = [
  ['Price', (r) => formatPrice(r.price)],
  ['Homes', (r) => r.homes.replace(/ Homes$/, '')],
  ['Kit', (r) => r.kit],
]

// Rows are built from the config, so new commands appear automatically.
export default function RankComparison() {
  const commands = [...new Set(RANKS.flatMap((r) => r.commands))]
  const head = 'sticky left-0 bg-ink px-3 py-2 text-left font-semibold'

  return (
    <details className="glass group mt-8">
      <summary className="flex cursor-pointer list-none items-center justify-center gap-2 p-4 font-bold [&::-webkit-details-marker]:hidden">
        Compare ranks <ChevronDown className="size-4 transition group-open:rotate-180" aria-hidden="true" />
      </summary>
      <div className="relative overflow-x-auto border-t border-white/10" tabIndex={0} role="region" aria-label="Rank comparison table">
        <table className="w-full min-w-[40rem] text-center text-sm">
          <thead>
            <tr>
              <th scope="col" className={head}>Rank</th>
              {RANKS.map((r) => <th key={r.id} scope="col" className="px-3 py-3 font-display font-black" style={{ color: r.color }}>{r.name}</th>)}
            </tr>
          </thead>
          <tbody>
            {DETAILS.map(([label, value]) => (
              <tr key={label} className="border-t border-white/10">
                <th scope="row" className={head}>{label}</th>
                {RANKS.map((r) => <td key={r.id} className="px-3 py-2">{value(r)}</td>)}
              </tr>
            ))}
            {commands.map((command) => (
              <tr key={command} className="border-t border-white/5">
                <th scope="row" className={`${head} font-mono text-xs`}>{command}</th>
                {RANKS.map((r) => {
                  const has = r.commands.includes(command)
                  const Icon = has ? Check : Minus
                  return (
                    <td key={r.id} className="px-3 py-2">
                      <Icon className={`mx-auto size-4 ${has ? '' : 'text-zinc-600'}`} style={has ? { color: r.color } : undefined} aria-hidden="true" />
                      <span className="sr-only">{has ? 'Included' : 'Not included'}</span>
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </details>
  )
}
