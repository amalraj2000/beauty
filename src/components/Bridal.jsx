import { Check } from 'lucide-react'
import { IMAGES } from '../data/siteData'
import { Button, Reveal, whatsappLink } from './ui'

const POINTS = ['Trial sessions to perfect your look', 'Makeup, hair and saree draping, together', 'Long-lasting, photo-ready finish']

export default function Bridal() {
  return (
    <section id="bridal" className="relative overflow-hidden bg-gradient-to-br from-blush via-blush-deep to-[#bfdfc4] py-24 lg:py-32">
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full rose-gold-bg opacity-20 blur-3xl" aria-hidden="true" />
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-2 lg:px-8">
        <Reveal className="order-2 lg:order-1">
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.3em] text-rose-dark">Bridal Beauty</p>
          <h2 className="text-4xl font-semibold sm:text-5xl lg:text-6xl">
            Your Special Day, <span className="italic rose-gold-text">Your Perfect Look</span>
          </h2>
          <p className="mt-6 max-w-xl leading-relaxed text-cocoa-soft">
            Your wedding day deserves a look that is unmistakably yours. We listen first, then create personalised bridal
            makeup and styling that complements your outfit, your features and your vision — so you feel radiant from the
            first moment to the last.
          </p>
          <ul className="mt-6 space-y-3">
            {POINTS.map((p) => (
              <li key={p} className="flex items-center gap-3 text-cocoa">
                <span className="flex h-6 w-6 items-center justify-center rounded-full rose-gold-bg text-white">
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                {p}
              </li>
            ))}
          </ul>
          <Button
            href={whatsappLink('Hello May Flower Beauty Care, I would like to enquire about bridal packages.')}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10"
          >
            Enquire About Bridal Packages
          </Button>
        </Reveal>

        <Reveal className="order-1 lg:order-2" delay={150}>
          <div className="relative mx-auto max-w-md lg:max-w-none">
            <div className="absolute -inset-3 rounded-[2.5rem] rose-gold-bg opacity-60" aria-hidden="true" />
            <img
              src={IMAGES.bridal}
              alt="Bride holding a soft floral bouquet in golden light"
              loading="lazy"
              className="relative aspect-[4/5] w-full rounded-[2rem] border-4 border-cream object-cover shadow-2xl"
            />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
