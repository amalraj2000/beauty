import { ArrowDown } from 'lucide-react'
import { IMAGES, SITE } from '../data/siteData'
import { useLang } from '../i18n'
import { Button } from './ui'
import { OpenBadge } from './Extras'

const PETALS = Array.from({ length: 16 }, (_, i) => ({
  left: (i * 37) % 100,
  size: 10 + ((i * 7) % 14),
  delay: -((i * 1.7) % 14),
  dur: 11 + ((i * 3) % 9),
}))

export default function Hero() {
  const { t } = useLang()
  return (
    <section id="home" className="relative flex min-h-[100svh] items-center overflow-hidden bg-cocoa">
      <img
        src={IMAGES.hero}
        alt="Close-up of a professional makeup application"
        className="kenburns absolute inset-0 h-full w-full object-cover object-[70%_30%]"
        fetchPriority="high"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-cocoa/90 via-cocoa/60 to-cocoa/10" />
      <div className="absolute inset-0 bg-gradient-to-t from-cocoa/50 via-transparent to-transparent" />

      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {PETALS.map((p, i) => (
          <span key={i} className="petal" style={{ left: `${p.left}%`, width: p.size, height: p.size, animationDelay: `${p.delay}s`, animationDuration: `${p.dur}s` }} />
        ))}
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-5 pb-24 pt-36 sm:pt-40 lg:px-8">
        <div className="max-w-2xl">
          <div className="fade-up flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-rose-light/60 bg-white/10 px-4 py-2 text-[0.65rem] uppercase tracking-[0.2em] text-blush backdrop-blur-sm sm:px-5 sm:text-xs sm:tracking-[0.25em]">
              <span className="h-1.5 w-1.5 rounded-full bg-rose-light" />
              {t(SITE.tagline, 'സൗന്ദര്യം • പരിചരണം • ആത്മവിശ്വാസം')}
            </span>
            <OpenBadge light />
          </div>
          <h1 className="fade-up mt-7 text-[2.75rem] font-semibold text-white sm:text-6xl lg:text-8xl" style={{ animationDelay: '150ms' }}>
            {t('Reveal Your', 'നിങ്ങളുടെ')}{' '}
            <span className="block italic hero-gold-text">{t('Natural Beauty', 'സ്വാഭാവിക സൗന്ദര്യം')}</span>
          </h1>
          <p className="fade-up mt-6 max-w-xl text-base font-light leading-relaxed text-blush sm:text-xl" style={{ animationDelay: '300ms' }}>
            {t(
              'Your Beauty, Our Passion — Experience the Perfect Blend of Elegance and Care.',
              'നിങ്ങളുടെ സൗന്ദര്യം, ഞങ്ങളുടെ ആവേശം — ചാരുതയും കരുതലും ചേർന്ന ഒരു അനുഭവം.',
            )}
          </p>
          <div className="fade-up mt-10 flex flex-col gap-4 sm:flex-row" style={{ animationDelay: '450ms' }}>
            <Button href="#contact" className="w-full sm:w-auto">{t('Book an Appointment', 'അപ്പോയിന്റ്മെന്റ് ബുക്ക് ചെയ്യൂ')}</Button>
            <Button href="#services" variant="light" className="w-full sm:w-auto">{t('Explore Our Services', 'ഞങ്ങളുടെ സേവനങ്ങൾ കാണൂ')}</Button>
          </div>
        </div>
      </div>

      <a href="#about" aria-label="Scroll to About" className="animate-float absolute bottom-8 left-1/2 -translate-x-1/2 text-white/80">
        <ArrowDown className="h-6 w-6" />
      </a>
    </section>
  )
}
