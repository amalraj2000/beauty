import { CONTACT, SITE } from '../data/siteData'
import { SocialIcon } from './ui'

const LINKS = [['Home', '#home'], ['About', '#about'], ['Services', '#services'], ['Gallery', '#gallery'], ['Contact', '#contact']]

export default function Footer() {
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
          <p className="mt-4 max-w-md text-sm leading-relaxed text-blush-deep/80">{SITE.description}</p>
          <p className="mt-3 text-xs uppercase tracking-[0.3em] text-rose-light">Ladies &amp; Kids</p>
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
          <h2 className="font-serif text-xl text-rose-light">Quick Links</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {LINKS.map(([l, h]) => (
              <li key={h}><a href={h} className="transition hover:text-white">{l}</a></li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-serif text-xl text-rose-light">Visit Us</h2>
          <ul className="mt-4 space-y-2 text-sm">
            <li>Owner: {SITE.owner}</li>
            <li>{CONTACT.phone}</li>
            <li>{CONTACT.address}</li>
            <li>{CONTACT.hours}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-rose-light/20 py-6 text-center text-xs text-blush-deep/70">
        © {new Date().getFullYear()} {SITE.name}. All rights reserved.
      </div>
    </footer>
  )
}
