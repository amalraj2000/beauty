import { CONTACT, SITE } from '../data/siteData'
import { useLang } from '../i18n'
import { InstallButton } from './Extras'
import { SocialIcon } from './ui'

const LINKS = [['Home', 'ഹോം', '/#home'], ['About', 'ഞങ്ങളെക്കുറിച്ച്', '/#about'], ['Services', 'സേവനങ്ങൾ', '/#services'], ['Gallery', 'ഗാലറി', '/#gallery'], ['Beauty Tips', 'ബ്യൂട്ടി ടിപ്സ്', '/tips'], ['FAQ', 'FAQ', '/#faq'], ['Contact', 'ബന്ധപ്പെടുക', '/#contact']]

export default function Footer() {
  const { t, lang } = useLang()
  const socials = [
    ['Instagram', 'instagram', CONTACT.instagram],
    ['Facebook', 'facebook', CONTACT.facebook],
  ]
  return (
    <footer className="bg-cocoa text-blush-deep">
      <div className="h-1 rose-gold-bg" />
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div className="lg:col-span-2">
          <a href="#home" className="flex items-center gap-2 text-white">
            <img src="/logo-mark.png" alt="" width="56" height="56" className="h-14 w-14 rounded-full ring-2 ring-rose-light/60" />
            <span className="font-serif text-2xl font-semibold">{SITE.name}</span>
          </a>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-blush-deep/80">{t(SITE.description, 'പ്രൊഫഷണൽ മേക്കപ്പ്, ബ്രൈഡൽ സ്റ്റൈലിംഗ്, മുടി–ചർമ്മ പരിചരണം എന്നിവ നൽകുന്ന സ്വാഗതാർഹമായ ബ്യൂട്ടി കെയർ — സ്നേഹത്തോടെ, നിങ്ങൾക്കായി മാത്രം.')}</p>
          <p className="mt-3 text-xs uppercase tracking-[0.3em] text-rose-light">{t('Ladies & Kids', 'വനിതകൾ & കുട്ടികൾ')}</p>
          <InstallButton />
          <div className="mt-6 flex gap-3">
            {socials.map(([label, icon, href]) => (
              <a
                key={label}
                href={href || undefined}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={href ? label : `${label} (link coming soon)`}
                aria-disabled={!href}
                className={`flex h-11 w-11 items-center justify-center rounded-full border border-rose-light/50 text-rose-light transition ${
                  href ? 'hover:bg-rose hover:text-white' : 'cursor-not-allowed opacity-50'
                }`}
              >
                <SocialIcon name={icon} />
              </a>
            ))}
          </div>
        </div>

        <nav aria-label="Footer">
          <h2 className="font-serif text-xl text-rose-light">{t('Quick Links', 'ക്വിക്ക് ലിങ്കുകൾ')}</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {LINKS.map(([l, m, h]) => (
              <li key={h}><a href={h} className="transition hover:text-white">{t(l, m)}</a></li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-serif text-xl text-rose-light">{t('Visit Us', 'സന്ദർശിക്കൂ')}</h2>
          <ul className="mt-4 space-y-2 text-sm">
            <li>{t('Owner', 'ഉടമ')}: {SITE.owner}</li>
            <li><a href={`tel:${CONTACT.phoneTel}`} className="hover:text-white">{CONTACT.phone}</a></li>
            <li>{lang === 'ml' ? CONTACT.addressMl : CONTACT.address}</li>
            <li>{lang === 'ml' ? CONTACT.hoursMl : CONTACT.hours}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-rose-light/20 py-6 text-center text-xs text-blush-deep/70">
        © {new Date().getFullYear()} {t(SITE.name, 'മേ ഫ്ലവർ ബ്യൂട്ടി കെയർ')}. {t('All rights reserved.', 'എല്ലാ അവകാശങ്ങളും നിക്ഷിപ്തം.')}
      </div>
    </footer>
  )
}
