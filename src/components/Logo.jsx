import { Shield } from 'lucide-react'

export default function Logo() {
  return (
    <a href="#home" className="flex items-center gap-2 font-display text-base font-extrabold tracking-wider sm:text-lg">
      <Shield className="size-7 text-emerald-400 drop-shadow-[0_0_8px_rgba(52,211,153,0.8)]" aria-hidden="true" />
      <span>UNBREAKABLE <span className="text-emerald-400">SMP</span></span>
    </a>
  )
}
