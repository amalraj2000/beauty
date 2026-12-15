import { useEffect, useState } from 'react'
import { Languages, Menu, X } from 'lucide-react'
import { CONTACT, OFFER, SITE } from '../data/siteData'
import { useLang } from '../i18n'
import { Button, whatsappLink } from './ui'

const LINKS = [
  ['Home', 'ഹോം', '/#home'],
  ['About', 'ഞങ്ങളെക്കുറിച്ച്', '/#about'],
  ['Services', 'സേവനങ്ങൾ', '/#services'],
  ['Gallery', 'ഗാലറി', '/#gallery'],
  ['Tips', 'ടിപ്സ്', '/tips'],
  ['Contact', 'ബന്ധപ്പെടുക', '/#contact'],
]

function OfferBar({ hidden }) {
  const { t } = useLang()
  const [closed, setClosed] = useState(() => {
    try {
      return localStorage.getItem('offer-closed') === OFFER.id
    } catch {
      return false
    }
  })
  if (!OFFER.enabled || closed) return null
  const close = () => {
    setClosed(true)
    try {
      localStorage.setItem('offer-closed', OFFER.id)
    } catch {
      /* ignore */
    }
  }
  return (
    <div className={`grid transition-all duration-500 ${hidden ? 'grid-rows-[0fr]' : 'grid-rows-[1fr]'}`}>
      <div className="min-h-0 overflow-hidden">
        <div className="rose-gold-bg relative flex items-center justify-center gap-3 px-10 py-2 text-center text-xs text-white sm:text-sm">
          <span className="animate-sway inline-block">✨</span>
          <span>{t(OFFER.text, OFFER.ml)}</span>
          <a
            href={whatsappLink('Hello May Flower Beauty Care, I would like to enquire about your offers.')}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden rounded-full bg-white/20 px-3 py-0.5 font-medium hover:bg-white/30 sm:inline"
          >
            {t(OFFER.cta, OFFER.ctaMl)}
          </a>
          <button onClick={close} aria-label={t('Close offer', 'ഓഫർ അടയ്ക്കുക')} className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-1.5 hover:bg-white/20">
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  )
}

export default function Navbar({ forceSolid = false }) {
  const { lang, setLang, t } = useLang()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const solid = scrolled || open || forceSolid
  const toggleLang = (
    <button
      onClick={() => setLang(lang === 'en' ? 'ml' : 'en')}
      aria-label={lang === 'en' ? 'Switch to Malayalam' : 'Switch to English'}
      className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition ${
        solid ? 'border-rose text-rose-dark hover:bg-rose hover:text-white' : 'border-white/60 text-white hover:bg-white hover:text-rose-dark'
      }`}
    >
      <Languages className="h-4 w-4" aria-hidden="true" />
      {lang === 'en' ? 'മലയാളം' : 'English'}
    </button>
  )

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        solid ? 'bg-cream/95 shadow-sm shadow-rose/10 backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <OfferBar hidden={scrolled && !open} />
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 lg:px-8" aria-label="Main">
        <a href="/" className="flex items-center gap-2" aria-label={`${SITE.name} — home`}>
          <img src="/logo-mark.png" alt="" width="44" height="44" className="h-11 w-11 rounded-full shadow-md ring-2 ring-white/70" />
          <span className={`font-serif text-lg font-semibold leading-none sm:text-2xl ${solid ? 'text-cocoa' : 'text-white'}`}>
            May Flower <span className="hidden sm:inline">Beauty Care</span>
            <span className="sm:hidden">Beauty</span>
          </span>
        </a>

        <ul className="hidden items-center gap-7 lg:flex">
          {LINKS.map(([en, ml, href]) => (
            <li key={href}>
              <a
                href={href}
                className={`group relative text-sm tracking-wide transition-colors ${
                  solid ? 'text-cocoa hover:text-rose' : 'text-white/90 hover:text-white'
                }`}
              >
                {t(en, ml)}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-rose transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2 sm:gap-3">
          {toggleLang}
          <Button href="/#contact" className="hidden !px-5 !py-2.5 md:inline-flex">{t('Book Appointment', 'ബുക്ക് ചെയ്യൂ')}</Button>
          <button
            className={`rounded-full p-2.5 lg:hidden ${solid ? 'text-cocoa' : 'text-white'}`}
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      <div id="mobile-menu" className={`grid overflow-hidden transition-all duration-500 lg:hidden ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
        <div className="min-h-0">
          <ul className={`space-y-1 px-5 pb-6 ${open ? 'menu-open' : ''}`}>
            {LINKS.map(([en, ml, href]) => (
              <li key={href}>
                <a
                  href={href}
                  onClick={() => setOpen(false)}
                  tabIndex={open ? 0 : -1}
                  className="block border-b border-blush-deep py-3.5 font-serif text-2xl text-cocoa transition-all hover:text-rose active:pl-3"
                >
                  {t(en, ml)}
                </a>
              </li>
            ))}
            <li className="space-y-3 pt-4">
              <Button href="/#contact" onClick={() => setOpen(false)} tabIndex={open ? 0 : -1} className="w-full">
                {t('Book Appointment', 'അപ്പോയിന്റ്മെന്റ് ബുക്ക് ചെയ്യൂ')}
              </Button>
              <Button href={`tel:${CONTACT.phoneTel}`} variant="outline" tabIndex={open ? 0 : -1} className="w-full">
                {t('Call', 'വിളിക്കൂ')} {CONTACT.phone}
              </Button>
            </li>
          </ul>
        </div>
      </div>
    </header>
  )
}
