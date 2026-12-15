import { useEffect } from 'react'
import { Button } from './ui'
import { SITE } from '../data/siteData'
import { useLang } from '../i18n'

/** Animated powder compact — stands in for the "0" of 404 */
function Compact() {
  const spark = [[30, 40, 0], [172, 52, .7], [24, 150, 1.3], [176, 146, 1.9], [100, 8, 1]]
  return (
    <span className="relative inline-flex">
      <span className="ripple absolute inset-0 rounded-full border-2 border-rose-light" aria-hidden="true" />
      <svg viewBox="0 0 200 200" className="wobble relative h-24 w-24 sm:h-52 sm:w-52" aria-hidden="true">
        <defs>
          <linearGradient id="gold404" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#2f6b43" /><stop offset=".5" stopColor="#8fc4a0" /><stop offset="1" stopColor="#1f4d31" />
          </linearGradient>
        </defs>
        <circle cx="100" cy="100" r="92" fill="url(#gold404)" />
        <circle cx="100" cy="100" r="76" fill="#fbfdf8" stroke="#2f6b43" strokeWidth="3" />
        <circle cx="100" cy="100" r="58" fill="#dcecdd" />
        <path d="M68 78q32-30 64 0" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity=".9" />
        <g className="brush-sweep">
          <rect x="94" y="40" width="12" height="90" rx="6" fill="#2f6b43" />
          <ellipse cx="100" cy="40" rx="15" ry="24" fill="#8fc4a0" />
        </g>
        {spark.map(([x, y, d], i) => (
          <path key={i} className="twinkle" style={{ animationDelay: `${d}s` }} d={`M${x} ${y - 9}l2.5 6.5 6.5 2.5-6.5 2.5-2.5 6.5-2.5-6.5-6.5-2.5 6.5-2.5z`} fill="#6fb083" />
        ))}
      </svg>
    </span>
  )
}

function Lipstick({ className = '' }) {
  return (
    <svg viewBox="0 0 40 120" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="lipgold" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#1f4d31" /><stop offset=".5" stopColor="#8fc4a0" /><stop offset="1" stopColor="#1f4d31" />
        </linearGradient>
      </defs>
      <g className="lip-rise">
        <path d="M12 52V20q8-18 16 0v32z" fill="#2f6b43" />
        <rect x="8" y="52" width="24" height="12" fill="#dcecdd" />
      </g>
      <rect x="6" y="64" width="28" height="52" rx="4" fill="url(#lipgold)" />
    </svg>
  )
}

export default function NotFound() {
  const { t } = useLang()
  useEffect(() => {
    const prev = document.title
    document.title = `Page not found | ${SITE.name}`
    const meta = document.createElement('meta')
    meta.name = 'robots'
    meta.content = 'noindex'
    document.head.appendChild(meta)
    return () => {
      document.title = prev
      meta.remove()
    }
  }, [])

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-blush via-cream to-blush px-5 py-16 text-center">
      <div className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full rose-gold-bg opacity-20 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full rose-gold-bg opacity-20 blur-3xl" aria-hidden="true" />

      <a href="/" className="mb-8 flex items-center gap-3">
        <img src="/logo-mark.png" alt="" className="h-12 w-12 rounded-full ring-2 ring-rose-light" />
        <span className="font-serif text-2xl font-semibold">{SITE.name}</span>
      </a>

      <h1 className="flex items-center justify-center gap-1 font-serif text-[5.5rem] font-semibold leading-none sm:gap-3 sm:text-[11rem]" aria-label="Error 404">
        <span className="n4-drop rose-gold-text" aria-hidden="true">4</span>
        <span className="n4-drop" style={{ animationDelay: '.25s' }}><Compact /></span>
        <span className="n4-drop rose-gold-text" style={{ animationDelay: '.5s' }} aria-hidden="true">4</span>
      </h1>

      <p className="fade-up mt-8 text-xs font-medium uppercase tracking-[0.3em] text-rose">{t('Page not found', 'പേജ് കണ്ടെത്തിയില്ല')}</p>
      <h2 className="fade-up mt-3 text-3xl font-semibold sm:text-5xl">
        {t('Oops! This page', 'അയ്യോ! ഈ പേജിന്')} <span className="italic rose-gold-text">{t('needs a touch-up', 'ഒരു ടച്ച്-അപ്പ് വേണം')}</span>
      </h2>
      <p className="fade-up mt-5 max-w-lg leading-relaxed text-cocoa-soft">
        {t("The page you're looking for has been blended away, or never existed. Let's get you back to something beautiful.", 'നിങ്ങൾ തിരയുന്ന പേജ് മാഞ്ഞുപോയി, അല്ലെങ്കിൽ ഒരിക്കലും ഉണ്ടായിരുന്നില്ല. മനോഹരമായ ഒന്നിലേക്ക് മടങ്ങാം.')}
      </p>

      <div className="fade-up mt-10 flex w-full max-w-xs flex-col gap-4 sm:max-w-none sm:w-auto sm:flex-row" style={{ animationDelay: "0.4s" }}>
        <Button href="/" className="w-full sm:w-auto">{t('Back to Home', 'ഹോമിലേക്ക് മടങ്ങൂ')}</Button>
        <Button href="/#services" variant="outline" className="w-full sm:w-auto">{t('Explore Our Services', 'ഞങ്ങളുടെ സേവനങ്ങൾ കാണൂ')}</Button>
      </div>

      <Lipstick className="absolute bottom-4 left-4 h-16 -rotate-12 opacity-70 sm:bottom-6 sm:left-6 sm:h-24" />
      <Lipstick className="absolute right-4 top-20 h-14 rotate-12 opacity-50 sm:right-8 sm:top-24 sm:h-20" />
    </main>
  )
}
