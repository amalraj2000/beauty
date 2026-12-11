import { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react'
import { GALLERY } from '../data/siteData'
import { SectionHeading } from './ui'

export default function Gallery() {
  const [active, setActive] = useState(null)
  const closeRef = useRef(null)
  const lastFocus = useRef(null)

  const open = (i) => {
    lastFocus.current = document.activeElement
    setActive(i)
  }
  const close = useCallback(() => {
    setActive(null)
    lastFocus.current?.focus?.()
  }, [])
  const step = useCallback((d) => setActive((i) => (i + d + GALLERY.length) % GALLERY.length), [])

  useEffect(() => {
    if (active === null) return
    const onKey = (e) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [active, close, step])

  const full = (src) => src.replace('w=900', 'w=1600')

  return (
    <section id="gallery" className="bg-cream py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading eyebrow="Gallery" title="Moments of Transformation">
          A glimpse of the looks, styles and treatments we love to create.
        </SectionHeading>

        <ul className="grid auto-rows-[160px] grid-cols-2 gap-3 sm:auto-rows-[200px] sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
          {GALLERY.map((g, i) => (
            <li key={g.src + i} className={g.span || ''}>
              <button
                onClick={() => open(i)}
                aria-label={`Open photo: ${g.alt}`}
                className="group relative block h-full w-full cursor-zoom-in overflow-hidden rounded-2xl"
              >
                <img
                  src={g.src}
                  alt={g.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <span className="absolute inset-0 flex items-center justify-center bg-rose-dark/40 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <ZoomIn className="h-8 w-8 text-white" aria-hidden="true" />
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {active !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
          className="fixed inset-0 z-[60] flex items-center justify-center bg-cocoa/95 p-4"
          onClick={close}
        >
          <button ref={closeRef} onClick={close} aria-label="Close" className="absolute right-4 top-4 rounded-full bg-white/10 p-3 text-white hover:bg-white/25">
            <X className="h-6 w-6" />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); step(-1) }}
            aria-label="Previous photo"
            className="absolute left-3 rounded-full bg-white/10 p-3 text-white hover:bg-white/25 sm:left-6"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <figure className="max-h-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <img src={full(GALLERY[active].src)} alt={GALLERY[active].alt} className="max-h-[80vh] rounded-xl object-contain shadow-2xl" />
            <figcaption className="mt-3 text-center text-sm text-blush-deep">{GALLERY[active].alt}</figcaption>
          </figure>
          <button
            onClick={(e) => { e.stopPropagation(); step(1) }}
            aria-label="Next photo"
            className="absolute right-3 rounded-full bg-white/10 p-3 text-white hover:bg-white/25 sm:right-6"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>
      )}
    </section>
  )
}
