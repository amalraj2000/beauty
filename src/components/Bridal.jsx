import { Check } from 'lucide-react'
import { IMAGES } from '../data/siteData'
import { useLang } from '../i18n'
import BridalBuilder from './BridalBuilder'
import { Button, Reveal, whatsappLink } from './ui'

const POINTS = [
  ['A look personalised to your outfit and features', 'നിങ്ങളുടെ വസ്ത്രത്തിനും മുഖഭാവത്തിനും ഇണങ്ങുന്ന വ്യക്തിഗത ലുക്ക്'],
  ['Makeup, hair and saree draping, together', 'മേക്കപ്പ്, ഹെയർ, സാരി ഡ്രേപ്പിംഗ് — ഒരുമിച്ച്'],
  ['Long-lasting, photo-ready finish', 'ദീർഘനേരം നിലനിൽക്കുന്ന, ഫോട്ടോയ്ക്ക് ചേരുന്ന ഫിനിഷ്'],
]

export default function Bridal() {
  const { lang, t } = useLang()
  return (
    <section id="bridal" className="relative overflow-hidden bg-gradient-to-br from-blush via-blush-deep to-[#bfdfc4] py-16 sm:py-24 lg:py-32">
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full rose-gold-bg opacity-20 blur-3xl" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <Reveal from="left" className="order-2 lg:order-1">
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.3em] text-rose-dark">{t('Bridal Beauty', 'ബ്രൈഡൽ ബ്യൂട്ടി')}</p>
            <h2 className="text-4xl font-semibold sm:text-5xl lg:text-6xl">
              {lang === 'ml' ? (
                <>നിങ്ങളുടെ പ്രത്യേക ദിനം, <span className="italic rose-gold-text">നിങ്ങളുടെ പൂർണ്ണ ലുക്ക്</span></>
              ) : (
                <>Your Special Day, <span className="italic rose-gold-text">Your Perfect Look</span></>
              )}
            </h2>
            <p className="mt-6 max-w-xl leading-relaxed text-cocoa-soft">
              {t(
                'Your wedding day deserves a look that is unmistakably yours. We listen first, then create personalised bridal makeup and styling that complements your outfit, your features and your vision — so you feel radiant from the first moment to the last.',
                'നിങ്ങളുടെ വിവാഹദിനം നിങ്ങളുടേതുമാത്രമായ ഒരു ലുക്ക് അർഹിക്കുന്നു. ഞങ്ങൾ ആദ്യം കേൾക്കും, പിന്നെ നിങ്ങളുടെ വസ്ത്രത്തിനും സവിശേഷതകൾക്കും കാഴ്ചപ്പാടിനും ഇണങ്ങുന്ന വ്യക്തിഗത ബ്രൈഡൽ മേക്കപ്പും സ്റ്റൈലിംഗും ഒരുക്കും — ആദ്യനിമിഷം മുതൽ അവസാനം വരെ നിങ്ങൾ തിളങ്ങാൻ.',
              )}
            </p>
            <ul className="mt-6 space-y-3">
              {POINTS.map(([en, ml]) => (
                <li key={en} className="flex items-center gap-3 text-cocoa">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full rose-gold-bg text-white">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  {t(en, ml)}
                </li>
              ))}
            </ul>
            <p className="mt-6 rounded-2xl border border-rose-light/60 bg-white/60 px-5 py-3 text-sm text-cocoa">
              {lang === 'ml' ? (
                <>ബ്രൈഡൽ പാക്കേജുകൾക്ക് വെവ്വേറെയാണ് വില — <strong>ഓഫർ വിലയ്ക്കായി ഞങ്ങളെ ബന്ധപ്പെടുക.</strong></>
              ) : (
                <>Bridal packages are priced individually — <strong>contact us for your offer price.</strong></>
              )}
            </p>
            <Button
              href={whatsappLink('Hello May Flower Beauty Care, I would like to enquire about bridal packages.')}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 w-full sm:w-auto"
            >
              {t('Enquire About Bridal Packages', 'ബ്രൈഡൽ പാക്കേജുകളെക്കുറിച്ച് അന്വേഷിക്കൂ')}
            </Button>
          </Reveal>

          <Reveal from="right" className="order-1 lg:order-2" delay={150}>
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="spin-slow absolute -inset-3 rounded-[2.5rem] rose-gold-bg opacity-60" aria-hidden="true" style={{ animationDuration: '40s' }} />
              <img
                src={IMAGES.bridal}
                alt="Bride holding a soft floral bouquet in golden light"
                loading="lazy"
                className="relative aspect-[4/5] w-full rounded-[2rem] border-4 border-cream object-cover shadow-2xl"
              />
            </div>
          </Reveal>
        </div>

        <BridalBuilder />
      </div>
    </section>
  )
}
