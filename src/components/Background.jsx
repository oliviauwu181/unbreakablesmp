import { useEffect, useState } from 'react'
import { SITE } from '../config/site'

// Shows a light SVG at once, then fades in your wallpaper after it has decoded.
export default function Background() {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const image = new Image()
    image.decoding = 'async'
    image.onload = () => setReady(true)
    image.src = SITE.backgroundImage
    return () => { image.onload = null }
  }, [])

  return (
    <div aria-hidden="true" className="fixed inset-0 -z-10 overflow-hidden bg-ink">
      <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${SITE.fallbackBackground})` }} />
      <div
        className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${ready ? 'opacity-100' : 'opacity-0'}`}
        style={ready ? { backgroundImage: `url(${SITE.backgroundImage})` } : undefined}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/55 to-ink/95" />
    </div>
  )
}
