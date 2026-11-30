import { MessagesSquare, Play } from 'lucide-react'
import { SITE } from '../config/site'
import Particles from './Particles'
import StatusBadge from './StatusBadge'
import CopyIpButton from './CopyIpButton'
import ExternalButton from './ExternalButton'

export default function Hero({ status, onJoin }) {
  return (
    <section id="home" className="relative flex min-h-svh items-center justify-center px-4 pb-16 pt-24 text-center">
      <Particles />
      <div className="relative w-full max-w-4xl animate-rise">
        <StatusBadge state={status.state} data={status.data} />
        <h1 className="hero-title mt-8 font-display font-black leading-none">
          <span className="block">UNBREAKABLE</span>
          <span className="block text-emerald-400 [text-shadow:0_0_40px_rgba(16,185,129,0.7)]">SMP</span>
        </h1>
        <p className="mt-6 text-sm font-semibold tracking-[0.3em] text-zinc-200 sm:text-lg">{SITE.tagline}</p>

        <div className="glass mx-auto mt-10 flex max-w-xl flex-col items-center gap-3 p-3 sm:flex-row sm:justify-between sm:pl-6">
          <div className="min-w-0 py-1 sm:text-left">
            <p className="text-[11px] uppercase tracking-widest text-zinc-400">Server IP · Java Edition</p>
            <p className="break-all font-mono text-base font-bold sm:text-lg">{SITE.serverIp}</p>
          </div>
          <CopyIpButton className="btn btn-ghost w-full sm:w-auto" />
        </div>

        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <button type="button" onClick={onJoin} className="btn btn-primary">
            <Play className="size-4" aria-hidden="true" /> Join Server
          </button>
          <ExternalButton url={SITE.discordUrl} className="btn btn-ghost">
            <MessagesSquare className="size-4" aria-hidden="true" /> Discord
          </ExternalButton>
        </div>
      </div>
    </section>
  )
}
