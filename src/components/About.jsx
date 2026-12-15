import { Gem, HeartHandshake, Sparkles } from 'lucide-react'
import { IMAGES, SITE, VALUES } from '../data/siteData'
import { useLang } from '../i18n'
import { Reveal } from './ui'

const ICONS = { HeartHandshake, Gem, Sparkles }

export default function About() {
  const { lang, t, loc } = useLang()
  return (
    <section id="about" className="relative bg-cream py-16 sm:py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-2 lg:gap-20 lg:px-8">
        <Reveal from="left" className="relative mx-auto w-full max-w-lg lg:max-w-none">
          <div className="absolute -left-4 -top-4 h-full w-full rounded-t-[12rem] rounded-b-3xl border border-rose-light" aria-hidden="true" />
          <img
            src={IMAGES.about}
            alt="Inside May Flower Beauty Care: mirror stations and styling chairs"
            loading="lazy"
            className="relative aspect-[4/5] w-full rounded-t-[12rem] rounded-b-3xl object-cover shadow-2xl shadow-rose/20"
          />
          <img
            src={IMAGES.aboutSmall}
            alt="Rose-toned makeup brushes and cosmetics"
            loading="lazy"
            className="animate-float absolute -bottom-6 -right-1 h-28 w-28 rounded-full border-4 border-cream object-cover shadow-xl sm:-bottom-8 sm:-right-3 sm:h-40 sm:w-40 sm:border-8"
          />
        </Reveal>

        <div>
          <Reveal>
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.3em] text-rose">{t('About Us', 'ഞങ്ങളെക്കുറിച്ച്')}</p>
            <h2 className="text-4xl font-semibold sm:text-5xl">
              {lang === 'ml' ? (
                <><span className="italic rose-gold-text">മേ ഫ്ലവർ</span> ബ്യൂട്ടി കെയറിലേക്ക് സ്വാഗതം</>
              ) : (
                <>Welcome to <span className="italic rose-gold-text">May Flower</span> Beauty Care</>
              )}
            </h2>
            <p className="mt-6 leading-relaxed text-cocoa-soft">
              {t(
                'At May Flower Beauty Care, beauty is about feeling comfortable, cared for and confident in your own skin. From everyday self-care to your most special celebrations, our team brings skill, warmth and attention to detail to every appointment.',
                'മേ ഫ്ലവർ ബ്യൂട്ടി കെയറിൽ, സൗന്ദര്യം എന്നാൽ സ്വന്തം ചർമ്മത്തിൽ സുഖവും കരുതലും ആത്മവിശ്വാസവും അനുഭവിക്കുക എന്നതാണ്. ദൈനംദിന പരിചരണം മുതൽ ഏറ്റവും പ്രത്യേകമായ ആഘോഷങ്ങൾ വരെ, ഓരോ അപ്പോയിന്റ്മെന്റിലും ഞങ്ങളുടെ ടീം വൈദഗ്ധ്യവും സ്നേഹവും ശ്രദ്ധയും നൽകുന്നു.',
              )}
            </p>
            <p className="mt-4 leading-relaxed text-cocoa-soft">
              {t(
                'We use quality products, follow careful hygiene practices and take the time to understand what suits you — because your satisfaction is the heart of everything we do.',
                'ഗുണമേന്മയുള്ള ഉൽപ്പന്നങ്ങൾ ഉപയോഗിച്ചും ശുചിത്വം പാലിച്ചും, നിങ്ങൾക്ക് എന്താണ് ചേരുന്നതെന്ന് മനസ്സിലാക്കിയും ഞങ്ങൾ പ്രവർത്തിക്കുന്നു — കാരണം നിങ്ങളുടെ സംതൃപ്തിയാണ് ഞങ്ങളുടെ എല്ലാ പ്രവർത്തനങ്ങളുടെയും കാതൽ.',
              )}
            </p>
            <p className="mt-6 font-serif text-xl italic text-rose-dark">
              — {SITE.owner}, <span className="not-italic text-base text-cocoa-soft">{t('Owner', 'ഉടമ')}</span>
            </p>
          </Reveal>

          <ul className="mt-10 space-y-6">
            {VALUES.map((v, i) => {
              const Icon = ICONS[v.icon]
              return (
                <Reveal as="li" from="right" key={v.title} delay={i * 150} className="flex gap-5">
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-blush text-rose">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-2xl font-semibold">{loc(v, 'title')}</h3>
                    <p className="mt-1 text-sm text-cocoa-soft">{loc(v, 'desc')}</p>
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
