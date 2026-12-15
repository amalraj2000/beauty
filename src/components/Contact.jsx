import { useEffect, useState } from 'react'
import { CheckCircle2, Clock, MapPin, Phone, TriangleAlert } from 'lucide-react'
import { CONTACT, SERVICES } from '../data/siteData'
import { useLang } from '../i18n'
import { OpenBadge } from './Extras'
import { Button, Reveal, SectionHeading, WhatsAppIcon, whatsappLink } from './ui'

const today = () => new Date().toISOString().split('T')[0]

function validate(v, t) {
  const e = {}
  if (v.name.trim().length < 2) e.name = t('Please enter your name.', 'ദയവായി നിങ്ങളുടെ പേര് നൽകൂ.')
  if (!/^[+\d][\d\s()-]{6,}$/.test(v.phone.trim())) e.phone = t('Please enter a valid phone number.', 'ശരിയായ ഫോൺ നമ്പർ നൽകൂ.')
  if (!v.service) e.service = t('Please choose a service.', 'ഒരു സേവനം തിരഞ്ഞെടുക്കൂ.')
  if (!v.date) e.date = t('Please pick a preferred date.', 'ഇഷ്ടപ്പെട്ട തീയതി തിരഞ്ഞെടുക്കൂ.')
  else if (v.date < today()) e.date = t('Please choose today or a future date.', 'ഇന്നോ വരും ദിവസമോ തിരഞ്ഞെടുക്കൂ.')
  return e
}

function buildMessage(v) {
  return [
    'Hello May Flower Beauty Care, I would like to request an appointment.',
    `Name: ${v.name.trim()}`,
    `Phone: ${v.phone.trim()}`,
    `Service: ${v.service}`,
    `Preferred date: ${v.date}`,
    v.message.trim() && `Message: ${v.message.trim()}`,
  ].filter(Boolean).join('\n')
}

export default function Contact({ selectedService }) {
  const { t, lang, loc } = useLang()
  const [values, setValues] = useState({ name: '', phone: '', service: '', date: '', message: '' })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState(null) // 'success' | 'error'

  useEffect(() => {
    if (selectedService) setValues((v) => ({ ...v, service: selectedService }))
  }, [selectedService])

  const set = (k) => (e) => {
    setValues((v) => ({ ...v, [k]: e.target.value }))
    if (errors[k]) setErrors((x) => ({ ...x, [k]: undefined }))
  }

  const onSubmit = (e) => {
    e.preventDefault()
    const errs = validate(values, t)
    setErrors(errs)
    if (Object.keys(errs).length) return setStatus('error')
    setStatus('success')
    // No booking backend: hand the request over to WhatsApp.
    window.open(whatsappLink(buildMessage(values)), '_blank', 'noopener,noreferrer')
  }

  const field = (k) =>
    `w-full rounded-xl border bg-white px-4 py-3 text-cocoa outline-none transition focus:border-rose focus:ring-2 focus:ring-rose/20 ${
      errors[k] ? 'border-red-400' : 'border-blush-deep'
    }`

  const Err = ({ k }) =>
    errors[k] ? <p id={`${k}-err`} className="mt-1 text-sm text-red-600">{errors[k]}</p> : null

  const mapSrc = CONTACT.mapQuery
    ? `https://www.google.com/maps?q=${encodeURIComponent(CONTACT.mapQuery)}&output=embed`
    : null

  const info = [
    { Icon: Phone, label: t('Phone', 'ഫോൺ'), value: CONTACT.phone, href: `tel:${CONTACT.phoneTel}` },
    { Icon: WhatsAppIcon, label: t('WhatsApp', 'വാട്സ്ആപ്പ്'), value: CONTACT.whatsapp, href: whatsappLink('Hello May Flower Beauty Care') },
    { Icon: MapPin, label: t('Address', 'വിലാസം'), value: lang === 'ml' ? CONTACT.addressMl : CONTACT.address },
    { Icon: Clock, label: t('Opening Hours', 'പ്രവൃത്തി സമയം'), value: lang === 'ml' ? CONTACT.hoursMl : CONTACT.hours },
  ]

  return (
    <section id="contact" className="bg-blush py-16 sm:py-16 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading eyebrow={t('Contact & Booking', 'ബന്ധപ്പെടുക & ബുക്കിംഗ്')} title={t("Let's Make You Feel Beautiful", 'നിങ്ങളെ സുന്ദരിയാക്കാം')}>
          {t("Send an appointment request and we'll get back to you to confirm a time.", 'അപ്പോയിന്റ്മെന്റ് അഭ്യർത്ഥന അയയ്ക്കൂ, സമയം ഉറപ്പിക്കാൻ ഞങ്ങൾ മറുപടി നൽകും.')}
        </SectionHeading>

        <div className="grid gap-10 lg:grid-cols-5">
          <Reveal className="space-y-6 lg:col-span-2">
            <ul className="space-y-5">
              {info.map(({ Icon, label, value, href }) => (
                <li key={label} className="flex items-start gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full rose-gold-bg text-white">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-rose-dark">{label}</p>
                    {href ? <a href={href} className="mt-0.5 block text-cocoa hover:text-rose">{value}</a> : <p className="mt-0.5 text-cocoa">{value}</p>}
                  </div>
                </li>
              ))}
            </ul>

            <div><OpenBadge /></div>

            <Button
              href={whatsappLink('Hello May Flower Beauty Care, I would like to book an appointment.')}
              target="_blank"
              rel="noopener noreferrer"
              className="!bg-[#25D366] !bg-none !shadow-none w-full sm:w-auto"
            >
              <WhatsAppIcon /> {t('Book via WhatsApp', 'വാട്സ്ആപ്പ് വഴി ബുക്ക് ചെയ്യൂ')}
            </Button>

            <div className="overflow-hidden rounded-3xl border border-rose-light/50 bg-white">
              {mapSrc ? (
                <iframe
                  title="Map showing May Flower Beauty Care"
                  src={mapSrc}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-64 w-full"
                />
              ) : (
                <div className="flex h-64 flex-col items-center justify-center gap-2 px-6 text-center text-cocoa-soft">
                  <MapPin className="h-8 w-8 text-rose-light" aria-hidden="true" />
                  <p className="text-sm"></p>
                </div>
              )}
            </div>
          </Reveal>

          <Reveal delay={150} className="lg:col-span-3">
            <form onSubmit={onSubmit} noValidate className="space-y-5 rounded-3xl bg-white p-6 shadow-xl shadow-rose/10 sm:p-10">
              <h3 className="text-3xl font-semibold">{t('Request an Appointment', 'അപ്പോയിന്റ്മെന്റ് അഭ്യർത്ഥന')}</h3>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-1.5 block text-sm font-medium">{t('Customer Name', 'പേര്')}</label>
                  <input id="name" autoComplete="name" value={values.name} onChange={set('name')} className={field('name')} aria-invalid={!!errors.name} aria-describedby={errors.name ? 'name-err' : undefined} />
                  <Err k="name" />
                </div>
                <div>
                  <label htmlFor="phone" className="mb-1.5 block text-sm font-medium">{t('Phone Number', 'ഫോൺ നമ്പർ')}</label>
                  <input id="phone" type="tel" autoComplete="tel" value={values.phone} onChange={set('phone')} className={field('phone')} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? 'phone-err' : undefined} />
                  <Err k="phone" />
                </div>
                <div>
                  <label htmlFor="service" className="mb-1.5 block text-sm font-medium">{t('Service Required', 'ആവശ്യമുള്ള സേവനം')}</label>
                  <select id="service" value={values.service} onChange={set('service')} className={field('service')} aria-invalid={!!errors.service} aria-describedby={errors.service ? 'service-err' : undefined}>
                    <option value="">{t('Select a service…', 'സേവനം തിരഞ്ഞെടുക്കൂ…')}</option>
                    {SERVICES.map((s) => <option key={s.id} value={s.name}>{loc(s, 'name')}</option>)}
                  </select>
                  <Err k="service" />
                </div>
                <div>
                  <label htmlFor="date" className="mb-1.5 block text-sm font-medium">{t('Preferred Appointment Date', 'ഇഷ്ടപ്പെട്ട തീയതി')}</label>
                  <input id="date" type="date" min={today()} value={values.date} onChange={set('date')} className={field('date')} aria-invalid={!!errors.date} aria-describedby={errors.date ? 'date-err' : undefined} />
                  <Err k="date" />
                </div>
              </div>

              <div>
                <label htmlFor="message" className="mb-1.5 block text-sm font-medium">{t('Additional Message', 'കൂടുതൽ സന്ദേശം')} <span className="text-cocoa-soft">{t('(optional)', '(ഓപ്ഷണൽ)')}</span></label>
                <textarea id="message" rows={4} value={values.message} onChange={set('message')} className={field('message')} />
              </div>

              <Button type="submit" className="w-full sm:w-auto"><WhatsAppIcon /> {t('Send via WhatsApp', 'വാട്സ്ആപ്പ് വഴി അയയ്ക്കൂ')}</Button>

              <div role="status" aria-live="polite">
                {status === 'success' && (
                  <p className="flex items-start gap-2 rounded-xl bg-green-50 p-4 text-sm text-green-800">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                    <span>
                      {t(
                        'Your request is ready and WhatsApp has opened with your details — please press send there. This is an enquiry only; your appointment is not confirmed until the parlour replies.',
                        'നിങ്ങളുടെ അഭ്യർത്ഥന തയ്യാറായി, വിവരങ്ങളോടെ വാട്സ്ആപ്പ് തുറന്നിട്ടുണ്ട് — അവിടെ അയയ്ക്കൂ. ഇത് അന്വേഷണം മാത്രമാണ്; പാർലർ മറുപടി നൽകുന്നതുവരെ അപ്പോയിന്റ്മെന്റ് ഉറപ്പായിട്ടില്ല.',
                      )}
                    </span>
                  </p>
                )}
                {status === 'error' && (
                  <p className="flex items-start gap-2 rounded-xl bg-red-50 p-4 text-sm text-red-800">
                    <TriangleAlert className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                    {t('Please fix the highlighted fields and try again.', 'ചുവപ്പിൽ കാണിച്ച ഫീൽഡുകൾ ശരിയാക്കി വീണ്ടും ശ്രമിക്കൂ.')}
                  </p>
                )}
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
