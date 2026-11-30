import { MessagesSquare, Vote } from 'lucide-react'
import { SITE } from '../config/site'
import Logo from './Logo'
import CopyIpButton from './CopyIpButton'
import ExternalButton from './ExternalButton'

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black/80 px-4 py-12 text-center">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6">
        <Logo />
        <div className="flex flex-col items-center gap-3 sm:flex-row">
          <code className="break-all font-bold">{SITE.serverIp}</code>
          <CopyIpButton className="btn btn-ghost !px-4 !py-2" />
        </div>
        <div className="flex gap-6 text-sm font-semibold">
          <ExternalButton url={SITE.discordUrl} className="flex items-center gap-2 hover:text-emerald-400">
            <MessagesSquare className="size-4" aria-hidden="true" /> Discord
          </ExternalButton>
          <a href="#vote" className="flex items-center gap-2 hover:text-emerald-400">
            <Vote className="size-4" aria-hidden="true" /> Vote
          </a>
        </div>
        <p className="text-sm text-zinc-400">© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
        <p className="max-w-xl text-xs text-zinc-500">
          NOT AN OFFICIAL MINECRAFT SERVER. {SITE.name} is not approved by or associated with Mojang or Microsoft.
        </p>
      </div>
    </footer>
  )
}
