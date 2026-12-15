import { useState } from 'react'
import { CalendarHeart } from 'lucide-react'
import { BRIDAL_OPTIONS } from '../data/siteData'
import { useLang } from '../i18n'
import { Reveal, WhatsAppIcon, whatsappLink } from './ui'

export default function BridalBuilder() {
  const { t, lang } = useLang()
  const [picked, setPicked] = useState([])
  const [date, setDate] = useState('')

  const toggle = (id) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]))
  const items = BRIDAL_OPTIONS.filter((o) => picked.includes(o.id))
  const message = [
    'Hello May Flower Beauty Care, I would like a bridal package quote.',
    items.length ? `Services wanted:\n${items.map((o) => `• ${o.en}`).join('\n')}` : 'Please suggest a package for me.',
    date && `Wedding date: ${date}`,
  ].filter(Boolean).join('\n')

  return (
    <Reveal className="mx-auto mt-14 max-w-3xl rounded-[2rem] border border-white/70 bg-white/80 p-6 shadow-xl shadow-rose/10 backdrop-blur sm:p-10">
      <div className="flex items-center gap-3">
        <span className="flex h-12 w-12 items-center justify-center rounded-full rose-gold-bg text-white">
          <CalendarHeart className="h-6 w-6" aria-hidden="true" />
        </span>
        <div>
          <h3 className="text-3xl font-semibold">{t('Build Your Bridal Package', 'നിങ്ങളുടെ ബ്രൈഡൽ പാക്കേജ് തിരഞ്ഞെടുക്കൂ')}</h3>
          <p className="text-sm text-cocoa-soft">{t('Tick what you need and send the list to us on WhatsApp for your offer price.', 'ആവശ്യമുള്ളവ ടിക്ക് ചെയ്ത്, ഓഫർ വിലയ്ക്കായി ലിസ്റ്റ് വാട്സ്ആപ്പിൽ ഞങ്ങൾക്ക് അയയ്ക്കൂ.')}</p>
        </div>
      </div>

      <fieldset className="mt-6">
        <legend className="sr-only">{t('Bridal services', 'ബ്രൈഡൽ സേവനങ്ങൾ')}</legend>
        <div className="grid gap-3 sm:grid-cols-2">
          {BRIDAL_OPTIONS.map((o) => {
            const on = picked.includes(o.id)
            return (
              <label
                key={o.id}
                className={`flex cursor-pointer items-center gap-3 rounded-2xl border px-4 py-3.5 text-sm transition-all duration-300 active:scale-[.98] ${
                  on ? 'border-rose bg-blush shadow-md' : 'border-blush-deep bg-white hover:border-rose-light'
                }`}
              >
                <input type="checkbox" checked={on} onChange={() => toggle(o.id)} className="h-5 w-5 accent-[#2f6b43]" />
                {lang === 'ml' ? o.ml : o.en}
              </label>
            )
          })}
        </div>
      </fieldset>

      <div className="mt-5">
        <label htmlFor="wedding-date" className="mb-1.5 block text-sm font-medium">
          {t('Wedding date', 'വിവാഹ തീയതി')} <span className="text-cocoa-soft">{t('(optional)', '(ഓപ്ഷണൽ)')}</span>
        </label>
        <input
          id="wedding-date"
          type="date"
          value={date}
          min={new Date().toISOString().split('T')[0]}
          onChange={(e) => setDate(e.target.value)}
          className="w-full rounded-xl border border-blush-deep bg-white px-4 py-3 outline-none transition focus:border-rose focus:ring-2 focus:ring-rose/20 sm:w-64"
        />
      </div>

      <a
        href={whatsappLink(message)}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-shine mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-7 py-3.5 text-sm font-medium text-white shadow-lg transition-all hover:-translate-y-0.5 sm:w-auto"
      >
        <WhatsAppIcon />
        {t('Send on WhatsApp', 'വാട്സ്ആപ്പിൽ അയയ്ക്കൂ')}
        {items.length > 0 && <span className="rounded-full bg-white/25 px-2 text-xs">{items.length}</span>}
      </a>
      <p className="mt-3 text-xs text-cocoa-soft">
        {t('This is an enquiry only — the package and price are confirmed by us on WhatsApp.', 'ഇത് അന്വേഷണം മാത്രമാണ് — പാക്കേജും വിലയും വാട്സ്ആപ്പിൽ ഞങ്ങൾ ഉറപ്പാക്കും.')}
      </p>
    </Reveal>
  )
}
