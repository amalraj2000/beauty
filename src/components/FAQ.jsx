import { useState } from 'react'
import { Plus } from 'lucide-react'
import { FAQ as ITEMS } from '../data/siteData'
import { useLang } from '../i18n'
import { Reveal, SectionHeading } from './ui'

export default function FAQ() {
  const { t, loc } = useLang()
  const [open, setOpen] = useState(0)
  return (
    <section id="faq" className="bg-cream py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-3xl px-5 lg:px-8">
        <SectionHeading eyebrow="FAQ" title={t('Frequently Asked Questions', 'പതിവായി ചോദിക്കുന്ന ചോദ്യങ്ങൾ')} />
        <ul className="space-y-3">
          {ITEMS.map((f, i) => {
            const isOpen = open === i
            return (
              <Reveal as="li" key={f.q} delay={(i % 4) * 70}>
                <div className={`rounded-2xl border bg-white transition-all duration-300 ${isOpen ? 'border-rose shadow-lg shadow-rose/10' : 'border-blush-deep'}`}>
                  <h3>
                    <button
                      onClick={() => setOpen(isOpen ? -1 : i)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-${i}`}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-serif text-xl font-semibold sm:text-2xl"
                    >
                      {loc(f, 'q')}
                      <Plus className={`h-5 w-5 shrink-0 text-rose transition-transform duration-300 ${isOpen ? 'rotate-45' : ''}`} aria-hidden="true" />
                    </button>
                  </h3>
                  <div id={`faq-${i}`} role="region" className={`grid transition-all duration-300 ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                    <div className="min-h-0 overflow-hidden">
                      <p className="px-5 pb-5 text-sm leading-relaxed text-cocoa-soft">{loc(f, 'a')}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
