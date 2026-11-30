import { COIN_PACKAGES } from '../config/coins'
import CoinCard from './CoinCard'

export default function CoinList() {
  return (
    // flex-wrap keeps an incomplete last row centred
    <div className="flex flex-wrap justify-center gap-4">
      {COIN_PACKAGES.map((pack) => (
        <div key={pack.id} className="flex w-full max-w-xs sm:w-[calc(50%-0.5rem)] sm:max-w-none md:w-[calc((100%-2rem)/3)] lg:w-[calc((100%-4rem)/5)]">
          <CoinCard pack={pack} />
        </div>
      ))}
    </div>
  )
}
