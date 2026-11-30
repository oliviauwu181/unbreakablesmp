import { ExternalLink } from 'lucide-react'
import { VOTE_LINKS } from '../config/voteLinks'
import { isPlaceholder } from '../links'
import Section from './Section'
import ExternalButton from './ExternalButton'

export default function VoteSection() {
  return (
    <Section id="vote" eyebrow="Support the server" title="VOTE FOR US" intro="Every vote helps new players discover UNBREAKABLE SMP.">
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {VOTE_LINKS.map(({ id, name, url, icon: Icon, logo }) => (
          <li key={id} className="glass card-hover group flex flex-col items-center p-6 text-center">
            <div className="grid size-16 place-items-center rounded-xl bg-emerald-500/10 transition group-hover:scale-110">
              {logo ? <img src={logo} alt="" loading="lazy" className="size-10 object-contain" /> : <Icon className="size-8 text-emerald-400" aria-hidden="true" />}
            </div>
            <h3 className="mt-4 font-display text-lg font-bold">{name}</h3>
            <p className="mt-1 min-h-5 text-xs text-zinc-400">{isPlaceholder(url) ? 'Placeholder link' : ''}</p>
            <ExternalButton url={url} className="btn btn-primary mt-4 w-full" aria-label={`Vote on ${name}`}>
              Vote <ExternalLink className="size-4" aria-hidden="true" />
            </ExternalButton>
          </li>
        ))}
      </ul>
    </Section>
  )
}
