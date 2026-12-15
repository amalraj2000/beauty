import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, ExternalLink, Quote, Star } from 'lucide-react'
import { GOOGLE, TESTIMONIALS } from '../data/siteData'
import { useLang } from '../i18n'
import { Button, SectionHeading } from './ui'

export default function Testimonials() {
  const { t, loc } = useLang()
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const touchX = useRef(0)
  const n = TESTIMONIALS.length
  const go = (d) => setI((v) => (v + d + n) % n)

  useEffect(() => {
    if (n < 2 || paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setInterval(() => setI((v) => (v + 1) % n), 5000)
    return () => clearInterval(t)
  }, [paused, n])

  return (
    <section className="relative overflow-hidden bg-cream py-16 sm:py-24 lg:py-28" aria-roledescription="carousel" aria-label="Testimonials">
      <div className="mx-auto max-w-4xl px-5 lg:px-8">
        <SectionHeading eyebrow={t('Testimonials', 'അഭിപ്രായങ്ങൾ')} title={t('Loved by Our Customers', 'ഉപഭോക്താക്കൾക്ക് പ്രിയപ്പെട്ടത്')} />
        <div className="-mt-6 mb-10 flex flex-col items-center gap-1 text-center">
          <div className="flex items-center gap-3">
            <span className="font-serif text-5xl font-semibold">{GOOGLE.rating.toFixed(1)}</span>
            <span className="flex text-amber-400" role="img" aria-label={`${GOOGLE.rating} out of 5 stars`}>
              {[0, 1, 2, 3, 4].map((k) => <Star key={k} className="h-5 w-5 fill-current" aria-hidden="true" />)}
            </span>
          </div>
          <p className="text-sm text-cocoa-soft">{t(`${GOOGLE.count} reviews on Google`, `ഗൂഗിളിൽ ${GOOGLE.count} റിവ്യൂകൾ`)}</p>
        </div>
        <div
          className="relative rounded-[2rem] bg-blush px-4 py-10 text-center sm:px-16 sm:py-12"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <Quote className="mx-auto h-10 w-10 text-rose-light" aria-hidden="true" />
          <div
            className="mt-4 overflow-hidden"
            aria-live="off"
            onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              const dx = e.changedTouches[0].clientX - touchX.current
              if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1)
            }}
          >
            <div className="flex transition-transform duration-700 ease-in-out" style={{ transform: `translateX(-${i * 100}%)` }}>
              {TESTIMONIALS.map((r, idx) => (
                <figure key={idx} className="w-full shrink-0 px-1" aria-hidden={idx !== i} aria-label={`Review ${idx + 1} of ${n}`}>
                  <blockquote className="font-serif text-xl italic leading-snug text-cocoa sm:text-3xl">“{r.text}”</blockquote>
                  <figcaption className="mt-6 text-sm tracking-wide text-cocoa-soft">
                    <span className="font-medium text-rose-dark">{r.name}</span>
                    <span className="mt-1 flex items-center justify-center gap-2">
                      <span className="flex text-amber-400" role="img" aria-label={`${r.stars} out of 5 stars`}>
                        {Array.from({ length: r.stars }, (_, k) => <Star key={k} className="h-4 w-4 fill-current" aria-hidden="true" />)}
                      </span>
                      {loc(r, 'when')} · {t('Google review', 'ഗൂഗിൾ റിവ്യൂ')}
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
          <Button href={GOOGLE.url} target="_blank" rel="noopener noreferrer" variant="outline" className="mt-4 !py-2.5">
            {t('Read all reviews on Google', 'ഗൂഗിളിലെ എല്ലാ റിവ്യൂകളും വായിക്കൂ')} <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </Button>

          <div className={`mt-6 items-center justify-center gap-4 ${n > 1 ? 'flex' : 'hidden'}`}>
            <button onClick={() => go(-1)} aria-label="Previous testimonial" className="rounded-full border border-rose p-3 text-rose hover:bg-rose hover:text-white transition active:scale-90">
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
            <button onClick={() => go(1)} aria-label="Next testimonial" className="rounded-full border border-rose p-3 text-rose hover:bg-rose hover:text-white transition active:scale-90">
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
