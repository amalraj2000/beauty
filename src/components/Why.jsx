import { Award, Flower2, Palette, ShieldCheck } from 'lucide-react'
import { WHY } from '../data/siteData'
import { useLang } from '../i18n'
import { Reveal, SectionHeading } from './ui'

const ICONS = { Award, ShieldCheck, Palette, Flower2 }

export default function Why() {
  const { t, loc } = useLang()
  return (
    <section className="bg-blush py-16 sm:py-24 lg:py-28" aria-labelledby="why-title">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading eyebrow={t('Why Choose Us', 'എന്തുകൊണ്ട് ഞങ്ങൾ')} title={t('The May Flower Difference', 'മേ ഫ്ലവർ വ്യത്യാസം')} />
        <h3 id="why-title" className="sr-only">Reasons to choose May Flower Beauty Care</h3>
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {WHY.map((w, i) => {
            const Icon = ICONS[w.icon]
            const title = loc(w, 'title')
            const desc = loc(w, 'desc')
            return (
              <Reveal as="li" from="zoom" key={title} delay={i * 130}>
                <div className="group h-full rounded-3xl border border-rose-light/40 bg-white/70 p-8 text-center transition-all duration-500 hover:-translate-y-2 hover:bg-white hover:shadow-xl hover:shadow-rose/15">
                  <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full rose-gold-bg text-white transition-transform duration-500 group-hover:rotate-12">
                    <Icon className="h-7 w-7" aria-hidden="true" />
                  </span>
                  <h4 className="mt-6 text-2xl font-semibold">{title}</h4>
                  <p className="mt-3 text-sm leading-relaxed text-cocoa-soft">{desc}</p>
                </div>
              </Reveal>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
