import { useEffect } from 'react'
import { ArrowLeft, ArrowRight, Clock } from 'lucide-react'
import { TIPS } from '../data/tips'
import { SITE } from '../data/siteData'
import { useLang } from '../i18n'
import Footer from './Footer'
import Navbar from './Navbar'
import { Button, Reveal, whatsappLink, WhatsAppIcon } from './ui'
import { FloatingActions, ScrollProgress } from './Extras'

function usePageTitle(title) {
  useEffect(() => {
    const prev = document.title
    document.title = title
    return () => { document.title = prev }
  }, [title])
}

function Shell({ children }) {
  return (
    <>
      <ScrollProgress />
      <Navbar forceSolid />
      <main id="main" className="bg-cream pb-20 pt-32 sm:pt-36">{children}</main>
      <Footer />
      <FloatingActions />
    </>
  )
}

export function TipsList() {
  const { t, loc } = useLang()
  usePageTitle(`${t('Beauty Tips', 'ബ്യൂട്ടി ടിപ്സ്')} | ${SITE.name}`)
  return (
    <Shell>
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <div className="mb-12 text-center">
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.3em] text-rose">{t('Beauty Tips', 'ബ്യൂട്ടി ടിപ്സ്')}</p>
          <h1 className="fade-up text-4xl font-semibold sm:text-6xl">{t('Beauty Tips & Advice', 'ബ്യൂട്ടി ടിപ്സും ഉപദേശങ്ങളും')}</h1>
          <p className="mx-auto mt-4 max-w-xl text-cocoa-soft">{t('Simple, practical ideas for skin, hair and your big day.', 'ചർമ്മം, മുടി, നിങ്ങളുടെ വലിയ ദിനം എന്നിവയ്ക്കുള്ള ലളിതവും പ്രായോഗികവുമായ ആശയങ്ങൾ.')}</p>
        </div>
        <ul className="grid gap-7 sm:grid-cols-2">
          {TIPS.map((p, i) => (
            <Reveal as="li" from="zoom" key={p.slug} delay={(i % 2) * 120}>
              <a href={`/tips/${p.slug}`} className="group block h-full overflow-hidden rounded-3xl bg-white shadow-md shadow-rose/10 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-rose/25">
                <div className="card-shine aspect-[16/9] overflow-hidden">
                  <img src={p.image} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                </div>
                <div className="p-6">
                  <p className="flex items-center gap-1.5 text-xs text-rose"><Clock className="h-3.5 w-3.5" aria-hidden="true" /> {p.minutes} {t('min read', 'മിനിറ്റ് വായന')}</p>
                  <h2 className="mt-2 text-2xl font-semibold sm:text-3xl">{loc(p, 'title')}</h2>
                  <p className="mt-2 text-sm text-cocoa-soft">{loc(p, 'excerpt')}</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-rose-dark">
                    {t('Read more', 'കൂടുതൽ വായിക്കൂ')} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </ul>
      </div>
    </Shell>
  )
}

export function TipPost({ post }) {
  const { t, lang } = useLang()
  const title = lang === 'ml' ? post.ml.title : post.title
  const body = lang === 'ml' ? post.ml.body : post.body
  usePageTitle(`${title} | ${SITE.name}`)
  return (
    <Shell>
      <article className="mx-auto max-w-3xl px-5 lg:px-8">
        <a href="/tips" className="mb-6 inline-flex items-center gap-2 text-sm text-rose-dark hover:text-rose">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" /> {t('All tips', 'എല്ലാ ടിപ്സും')}
        </a>
        <h1 className="fade-up text-4xl font-semibold sm:text-6xl">{title}</h1>
        <p className="mt-3 flex items-center gap-1.5 text-sm text-rose"><Clock className="h-4 w-4" aria-hidden="true" /> {post.minutes} {t('min read', 'മിനിറ്റ് വായന')}</p>
        <img src={post.image} alt="" className="fade-up mt-8 aspect-[16/9] w-full rounded-3xl object-cover shadow-xl shadow-rose/15" />
        <div className="mt-8 space-y-5 text-lg leading-relaxed text-cocoa-soft">
          {body.map((para, i) => <p key={i}>{para}</p>)}
        </div>
        <p className="mt-8 rounded-2xl bg-blush px-5 py-4 text-sm text-cocoa-soft">
          {t('These are general tips. Skin and hair differ from person to person — for specific concerns, please consult a professional.', 'ഇവ പൊതുവായ നിർദ്ദേശങ്ങളാണ്. ചർമ്മവും മുടിയും ഓരോരുത്തർക്കും വ്യത്യസ്തമാണ് — പ്രത്യേക പ്രശ്നങ്ങൾക്ക് ഒരു വിദഗ്ധനെ സമീപിക്കൂ.')}
        </p>
        <div className="mt-10 flex flex-col gap-4 rounded-3xl bg-gradient-to-br from-blush to-blush-deep p-8 text-center sm:flex-row sm:items-center sm:justify-between sm:text-left">
          <div>
            <h2 className="text-3xl font-semibold">{t('Want a look made just for you?', 'നിങ്ങൾക്കായി ഒരുക്കിയ ലുക്ക് വേണോ?')}</h2>
            <p className="mt-1 text-sm text-cocoa-soft">{t('Message us and we will help you pick the right service.', 'ഞങ്ങൾക്ക് സന്ദേശമയയ്ക്കൂ, ശരിയായ സേവനം തിരഞ്ഞെടുക്കാൻ സഹായിക്കാം.')}</p>
          </div>
          <Button href={whatsappLink(`Hello May Flower Beauty Care, I read "${post.title}" and would like to book.`)} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon /> {t('Chat on WhatsApp', 'വാട്സ്ആപ്പിൽ ചാറ്റ് ചെയ്യൂ')}
          </Button>
        </div>
      </article>
    </Shell>
  )
}
