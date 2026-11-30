import { Check, Copy } from 'lucide-react'
import { useCopyIp } from '../hooks/useCopyIp'

export default function CopyIpButton({ className = 'btn btn-ghost', label = 'Copy IP' }) {
  const { copy, copied } = useCopyIp()
  const Icon = copied ? Check : Copy
  return (
    <button type="button" onClick={copy} className={className}>
      <Icon className="size-4" aria-hidden="true" />
      {copied ? 'Copied!' : label}
    </button>
  )
}
