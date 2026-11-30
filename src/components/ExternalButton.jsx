import { useToast } from '../context/ToastContext'
import { isPlaceholder } from '../links'

// Opens a real link in a new tab. Placeholder links explain themselves instead.
export default function ExternalButton({ url, className, children, ...props }) {
  const toast = useToast()

  if (isPlaceholder(url)) {
    return (
      <button type="button" className={className} title="Placeholder link" onClick={() => toast('This link is a placeholder and is not set up yet.', 'info')} {...props}>
        {children}
      </button>
    )
  }
  return (
    <a href={url} target="_blank" rel="noopener noreferrer" className={className} {...props}>
      {children}
    </a>
  )
}
