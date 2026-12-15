import { useState } from 'react'
import { ArrowRight, Download } from 'lucide-react'
import { SERVICES } from '../data/siteData'
import { useLang } from '../i18n'
import { printMenu } from '../utils/menu'
import { Button, Reveal, SectionHeading } from './ui'

export default function Services({ onBook }) {
  const { lang, t, loc } = useLang()
  const [cat, setCat] = useState('ladies')
  const list = SERVICES.filter((s) => s.cat === cat)
  const tabs = [
    ['ladies', t('Ladies', 'വനിതകൾ')],
    ['kids', t('Kids', 'കുട്ടികൾ')],
  ]

  return (
    <section id="services" className="bg-blush py-16 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading eyebrow={t('Our Services', 'ഞങ്ങളുടെ സേവനങ്ങൾ')} title={t('Beauty Services, Beautifully Done', 'മനോഹരമായ സൗന്ദര്യ സേവനങ്ങൾ')}>
          {t(
            'From bridal artistry to everyday care — choose the treatment that makes you feel your best.',
            'ബ്രൈഡൽ ആർട്ടിസ്ട്രി മുതൽ ദൈനംദിന പരിചരണം വരെ — നിങ്ങൾക്ക് ഏറ്റവും നല്ലതായി തോന്നിക്കുന്ന സേവനം തിരഞ്ഞെടുക്കൂ.',
          )}
        </SectionHeading>

        <div className="-mt-4 mb-10 flex flex-col items-center gap-5">
          <div role="tablist" aria-label={t('Service category', 'സേവന വിഭാഗം')} className="inline-flex rounded-full bg-white p-1.5 shadow-md shadow-rose/10">
            {tabs.map(([id, label]) => (
              <button
                key={id}
                role="tab"
                aria-selected={cat === id}
                onClick={() => setCat(id)}
                className={`rounded-full px-7 py-2.5 text-sm font-medium transition-all duration-300 ${
                  cat === id ? 'rose-gold-bg text-white shadow' : 'text-cocoa hover:text-rose'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          <Button variant="outline" onClick={() => printMenu(lang)} className="!py-2.5">
            <Download className="h-4 w-4" aria-hidden="true" />
            {t('Download Menu (PDF)', 'മെനു ഡൗൺലോഡ് ചെയ്യൂ (PDF)')}
          </Button>
        </div>

        <ul key={cat} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" role="tabpanel">
          {list.map((s, i) => (
            <Reveal as="li" from="zoom" key={s.id} delay={(i % 4) * 110}>
              <article className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-md shadow-rose/10 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-rose/25">
                <div className="card-shine relative aspect-[4/3] overflow-hidden">
                  <img
                    src={s.image}
                    alt={`${s.name} at May Flower Beauty Care`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-cocoa/40 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-2xl font-semibold">{loc(s, 'name')}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-cocoa-soft">{loc(s, 'desc')}</p>
                  <p className="mt-4 text-sm font-medium text-rose">{loc(s, 'price')}</p>
                  <button
                    onClick={() => onBook(s.name)}
                    className="mt-4 inline-flex cursor-pointer items-center gap-2 self-start rounded-full border border-rose px-5 py-2 text-sm text-rose-dark transition-all duration-300 hover:bg-rose hover:text-white"
                  >
                    {t('Book Now', 'ബുക്ക് ചെയ്യൂ')}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
