import { useEffect, useRef, useState } from 'react'

// Section wrapper with heading and a one-time reveal on scroll.
export default function Section({ id, eyebrow, title, intro, children }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return setVisible(true)
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true)
        observer.disconnect()
      }
    }, { rootMargin: '0px 0px -60px 0px' })
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id={id} ref={ref} aria-labelledby={`${id}-title`} className={`mx-auto max-w-6xl scroll-mt-16 px-4 py-16 sm:px-6 sm:py-24 ${visible ? 'reveal is-visible' : 'reveal'}`}>
      <div className="mb-10 text-center">
        <p className="text-xs font-bold uppercase tracking-[0.35em] text-emerald-400">{eyebrow}</p>
        <h2 id={`${id}-title`} className="mt-3 font-display text-3xl font-extrabold sm:text-5xl">{title}</h2>
        {intro && <p className="mx-auto mt-4 max-w-2xl text-zinc-300">{intro}</p>}
      </div>
      {children}
    </section>
  )
}
