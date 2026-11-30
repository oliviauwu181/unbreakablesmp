import { ExternalLink, MessagesSquare } from 'lucide-react'
import { SITE } from '../config/site'
import Section from './Section'
import ExternalButton from './ExternalButton'

export default function DiscordSection() {
  return (
    <Section id="discord" eyebrow="Discord" title="JOIN OUR COMMUNITY">
      <div className="glass relative mx-auto max-w-3xl overflow-hidden p-8 text-center sm:p-12">
        <div aria-hidden="true" className="absolute -top-24 left-1/2 size-64 -translate-x-1/2 rounded-full bg-emerald-500/20 blur-3xl" />
        <div className="relative">
          <div className="mx-auto grid size-20 animate-float place-items-center rounded-2xl border border-emerald-400/40 bg-emerald-500/10">
            <MessagesSquare className="size-10 text-emerald-400" aria-hidden="true" />
          </div>
          <p className="mx-auto mt-6 max-w-xl text-zinc-300">
            Meet other players, find teammates, hear about events and updates first, and get help from staff. The adventure continues even when you're away from the game.
          </p>
          <ExternalButton url={SITE.discordUrl} className="btn btn-primary mt-8">
            <MessagesSquare className="size-4" aria-hidden="true" /> Join Discord
            <ExternalLink className="size-4" aria-hidden="true" />
          </ExternalButton>
        </div>
      </div>
    </Section>
  )
}
