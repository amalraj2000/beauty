import { Gem, HeartHandshake, Sparkles } from 'lucide-react'
import { IMAGES, SITE, VALUES } from '../data/siteData'
import { Reveal } from './ui'

const ICONS = { HeartHandshake, Gem, Sparkles }

export default function About() {
  return (
    <section id="about" className="relative bg-cream py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-2 lg:gap-20 lg:px-8">
        <Reveal className="relative mx-auto w-full max-w-lg lg:max-w-none">
          <div className="absolute -left-4 -top-4 h-full w-full rounded-t-[12rem] rounded-b-3xl border border-rose-light" aria-hidden="true" />
          <img
            src={IMAGES.about}
            alt="Bright, welcoming salon interior with styling chairs"
            loading="lazy"
            className="relative aspect-[4/5] w-full rounded-t-[12rem] rounded-b-3xl object-cover shadow-2xl shadow-rose/20"
          />
          <img
            src={IMAGES.aboutSmall}
            alt="Rose-toned makeup brushes and cosmetics"
            loading="lazy"
            className="animate-float absolute -bottom-8 -right-3 hidden h-40 w-40 rounded-full border-8 border-cream object-cover shadow-xl sm:block"
          />
        </Reveal>

        <div>
          <Reveal>
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.3em] text-rose">About Us</p>
            <h2 className="text-4xl font-semibold sm:text-5xl">
              Welcome to <span className="italic rose-gold-text">May Flower</span> Beauty Care
            </h2>
            <p className="mt-6 leading-relaxed text-cocoa-soft">
              At May Flower Beauty Care, beauty is about feeling comfortable, cared for and confident in your own skin.
              From everyday self-care to your most special celebrations, our team brings skill, warmth and attention to
              detail to every appointment.
            </p>
            <p className="mt-4 leading-relaxed text-cocoa-soft">
              We use quality products, follow careful hygiene practices and take the time to understand what suits you —
              because your satisfaction is the heart of everything we do.
            </p>
            <p className="mt-6 font-serif text-xl italic text-rose-dark">
              — {SITE.owner}, <span className="not-italic text-base text-cocoa-soft">Owner</span>
            </p>
          </Reveal>

          <ul className="mt-10 space-y-6">
            {VALUES.map(({ icon, title, desc }, i) => {
              const Icon = ICONS[icon]
              return (
                <Reveal as="li" key={title} delay={i * 120} className="flex gap-5">
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-blush text-rose">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-2xl font-semibold">{title}</h3>
                    <p className="mt-1 text-sm text-cocoa-soft">{desc}</p>
                  </div>
                </Reveal>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
