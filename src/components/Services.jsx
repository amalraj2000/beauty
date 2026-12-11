import { ArrowRight } from 'lucide-react'
import { SERVICES } from '../data/siteData'
import { Reveal, SectionHeading } from './ui'

export default function Services({ onBook }) {
  return (
    <section id="services" className="bg-blush py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading eyebrow="Our Services" title="Beauty Services, Beautifully Done">
          From bridal artistry to everyday care — choose the treatment that makes you feel your best.
        </SectionHeading>

        <ul className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {SERVICES.map((s, i) => (
            <Reveal as="li" key={s.name} delay={(i % 4) * 90}>
              <article className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-md shadow-rose/10 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-rose/25">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={s.image}
                    alt={`${s.name} at May Flower Beauty Care`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-cocoa/40 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-2xl font-semibold">{s.name}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-cocoa-soft">{s.desc}</p>
                  <p className="mt-4 text-sm font-medium text-rose">{s.price}</p>
                  <button
                    onClick={() => onBook(s.name)}
                    className="mt-4 inline-flex cursor-pointer items-center gap-2 self-start rounded-full border border-rose px-5 py-2 text-sm text-rose-dark transition-all duration-300 hover:bg-rose hover:text-white"
                  >
                    Book Now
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
