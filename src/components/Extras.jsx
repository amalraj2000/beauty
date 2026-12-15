import { useEffect, useState } from 'react'
import { Download, Phone, Sparkles } from 'lucide-react'
import { CONTACT, HOURS, SERVICES } from '../data/siteData'
import { useLang } from '../i18n'
import { useOpenNow } from '../hooks/useOpenNow'
import { DEFAULT_ENQUIRY, WhatsAppIcon, whatsappLink } from './ui'

const DAYS_EN = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
const DAYS_ML = ['ഞായർ', 'തിങ്കൾ', 'ചൊവ്വ', 'ബുധൻ', 'വ്യാഴം', 'വെള്ളി', 'ശനി']

/** Live Open now / Closed badge (India time) */
export function OpenBadge({ light = false }) {
  const { lang, t } = useLang()
  const s = useOpenNow()
  const L = (o) => o[lang] || o.en
  let text
  if (s.open) {
    text = t(`Open now · until ${HOURS.closeLabel.en}`, `ഇപ്പോൾ തുറന്നിരിക്കുന്നു · ${HOURS.closeLabel.ml} വരെ`)
  } else {
    const when = s.today
      ? t('today', 'ഇന്ന്')
      : s.tomorrow
        ? t('tomorrow', 'നാളെ')
        : lang === 'ml' ? DAYS_ML[s.nextDay] : DAYS_EN[s.nextDay]
    text = t(`Closed · opens ${when} ${HOURS.openLabel.en}`, `അടച്ചിരിക്കുന്നു · ${when} ${L(HOURS.openLabel)} തുറക്കും`)
  }
  return (
    <span
      role="status"
      className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium backdrop-blur-sm ${
        light ? 'bg-white/15 text-white' : 'bg-white text-cocoa shadow'
      }`}
    >
      <span className="relative flex h-2.5 w-2.5">
        {s.open && <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />}
        <span className={`relative inline-flex h-2.5 w-2.5 rounded-full ${s.open ? 'bg-green-400' : 'bg-red-400'}`} />
      </span>
      {text}
    </span>
  )
}

/** Thin progress bar showing scroll position */
export function ScrollProgress() {
  const [w, setW] = useState(0)
  useEffect(() => {
    const on = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight
      setW(h > 0 ? (window.scrollY / h) * 100 : 0)
    }
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return <div className="rose-gold-bg fixed left-0 top-0 z-[60] h-1 transition-[width] duration-150" style={{ width: `${w}%` }} aria-hidden="true" />
}

/** Floating call + WhatsApp buttons */
export function FloatingActions() {
  const { t } = useLang()
  return (
    <div className="safe-bottom fixed right-4 z-50 flex flex-col gap-3">
      <a
        href={`tel:${CONTACT.phoneTel}`}
        aria-label={t('Call us', 'ഞങ്ങളെ വിളിക്കൂ')}
        className="rose-gold-bg flex h-12 w-12 items-center justify-center rounded-full text-white shadow-xl transition-transform hover:scale-110 active:scale-95 sm:hidden"
      >
        <Phone className="h-5 w-5" />
      </a>
      <a
        href={whatsappLink(DEFAULT_ENQUIRY)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t('Chat with us on WhatsApp', 'വാട്സ്ആപ്പിൽ ചാറ്റ് ചെയ്യൂ')}
        className="pulse-ring flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl transition-transform hover:scale-110 active:scale-95"
      >
        <WhatsAppIcon className="h-7 w-7" />
      </a>
    </div>
  )
}

/** Scrolling ribbon of service names */
export function Marquee() {
  const { loc } = useLang()
  const names = SERVICES.filter((s) => s.cat === 'ladies').map((s) => loc(s, 'name'))
  const items = [...names, ...names]
  return (
    <div className="marquee overflow-hidden bg-rose-dark py-3 text-blush sm:py-4" aria-hidden="true">
      <div className="marquee-track flex items-center gap-8 whitespace-nowrap font-serif text-xl italic sm:text-2xl">
        {items.map((n, i) => (
          <span key={i} className="flex items-center gap-8">
            {n}
            <Sparkles className="animate-sway h-4 w-4 text-rose-light" />
          </span>
        ))}
      </div>
    </div>
  )
}

/** "Install app" button (shown when the browser allows it) */
export function InstallButton() {
  const { t } = useLang()
  const [evt, setEvt] = useState(null)
  useEffect(() => {
    const on = (e) => {
      e.preventDefault()
      setEvt(e)
    }
    window.addEventListener('beforeinstallprompt', on)
    return () => window.removeEventListener('beforeinstallprompt', on)
  }, [])
  const isIos = /iphone|ipad|ipod/i.test(navigator.userAgent) && !window.matchMedia('(display-mode: standalone)').matches
  if (!evt && !isIos) return null
  return (
    <div className="mt-6">
      {evt ? (
        <button
          onClick={async () => {
            evt.prompt()
            await evt.userChoice
            setEvt(null)
          }}
          className="inline-flex items-center gap-2 rounded-full border border-rose-light/60 px-5 py-2.5 text-sm text-rose-light transition hover:bg-rose hover:text-white"
        >
          <Download className="h-4 w-4" aria-hidden="true" />
          {t('Add to home screen', 'ഹോം സ്ക്രീനിൽ ചേർക്കൂ')}
        </button>
      ) : (
        <p className="text-xs text-blush-deep/80">
          {t('Add to home screen: tap Share, then “Add to Home Screen”.', 'ഹോം സ്ക്രീനിൽ ചേർക്കാൻ: Share അമർത്തി “Add to Home Screen” തിരഞ്ഞെടുക്കൂ.')}
        </p>
      )}
    </div>
  )
}
