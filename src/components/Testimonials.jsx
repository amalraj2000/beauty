import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, ExternalLink, Quote, Star } from 'lucide-react'
import { GOOGLE, TESTIMONIALS } from '../data/siteData'
import { Button, SectionHeading } from './ui'

export default function Testimonials() {
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const n = TESTIMONIALS.length
  const go = (d) => setI((v) => (v + d + n) % n)

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setInterval(() => setI((v) => (v + 1) % n), 6000)
    return () => clearInterval(t)
  }, [paused, n])

  return (
    <section className="relative overflow-hidden bg-cream py-24 lg:py-28" aria-roledescription="carousel" aria-label="Testimonials">
      <div className="mx-auto max-w-4xl px-5 lg:px-8">
        <SectionHeading eyebrow="Testimonials" title="Loved by Our Customers" />
        <div className="-mt-6 mb-10 flex flex-col items-center gap-1 text-center">
          <div className="flex items-center gap-3">
            <span className="font-serif text-5xl font-semibold">{GOOGLE.rating.toFixed(1)}</span>
            <span className="flex text-amber-400" role="img" aria-label={`${GOOGLE.rating} out of 5 stars`}>
              {[0, 1, 2, 3, 4].map((k) => <Star key={k} className="h-5 w-5 fill-current" aria-hidden="true" />)}
            </span>
          </div>
          <p className="text-sm text-cocoa-soft">{GOOGLE.count} reviews on Google</p>
        </div>
        <div
          className="relative rounded-[2rem] bg-blush px-6 py-12 text-center sm:px-16"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <Quote className="mx-auto h-10 w-10 text-rose-light" aria-hidden="true" />
          <div aria-live="polite" className="mt-4 min-h-[9rem]">
            {TESTIMONIALS.map((t, idx) => (
              <figure key={idx} hidden={idx !== i} className="fade-up">
                <blockquote className="font-serif text-2xl italic leading-snug text-cocoa sm:text-3xl">“{t.text}”</blockquote>
                <figcaption className="mt-6 text-sm tracking-wide text-cocoa-soft">
                  <span className="font-medium text-rose-dark">{t.name}</span>
                  <span className="mt-1 flex items-center justify-center gap-2">
                    <span className="flex text-amber-400" role="img" aria-label={`${t.stars} out of 5 stars`}>
                      {Array.from({ length: t.stars }, (_, k) => <Star key={k} className="h-4 w-4 fill-current" aria-hidden="true" />)}
                    </span>
                    {t.when} · Google review
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
          <Button href={GOOGLE.url} target="_blank" rel="noopener noreferrer" variant="outline" className="mt-4 !py-2.5">
            Read all reviews on Google <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </Button>

          <div className={`mt-6 items-center justify-center gap-4 ${n > 1 ? 'flex' : 'hidden'}`}>
            <button onClick={() => go(-1)} aria-label="Previous testimonial" className="rounded-full border border-rose p-2 text-rose hover:bg-rose hover:text-white transition">
              <ChevronLeft className="h-5 w-5" />
            </button>
            <div className="flex gap-2">
              {TESTIMONIALS.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setI(idx)}
                  aria-label={`Show testimonial ${idx + 1}`}
                  aria-current={idx === i}
                  className={`h-2.5 rounded-full transition-all ${idx === i ? 'w-8 bg-rose' : 'w-2.5 bg-rose-light/60'}`}
                />
              ))}
            </div>
            <button onClick={() => go(1)} aria-label="Next testimonial" className="rounded-full border border-rose p-2 text-rose hover:bg-rose hover:text-white transition">
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
