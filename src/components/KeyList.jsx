import { useState } from 'react'
import { KEYS } from '../config/keys'
import KeyCard from './KeyCard'
import VoteKeyCard from './VoteKeyCard'
import VoteKeyModal from './VoteKeyModal'

export default function KeyList() {
  const [voteOpen, setVoteOpen] = useState(false)
  return (
    <>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {KEYS.map((item) => <KeyCard key={item.id} item={item} />)}
      </div>
      <VoteKeyCard onOpen={() => setVoteOpen(true)} />
      <VoteKeyModal open={voteOpen} onClose={() => setVoteOpen(false)} />
    </>
  )
}
