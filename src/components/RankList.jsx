import { RANKS } from '../config/ranks'
import RankCard from './RankCard'
import RankComparison from './RankComparison'

export default function RankList() {
  return (
    <>
      {/* flex-wrap keeps the last row of five centred */}
      <div className="flex flex-wrap justify-center gap-5">
        {RANKS.map((rank) => (
          <div key={rank.id} className="flex w-full max-w-sm sm:w-[calc(50%-0.625rem)] sm:max-w-none lg:w-[calc((100%-2.5rem)/3)] [&>article]:w-full">
            <RankCard rank={rank} />
          </div>
        ))}
      </div>
      <RankComparison />
    </>
  )
}
