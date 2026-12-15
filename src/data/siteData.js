// ─────────────────────────────────────────────────────────────
//  EDIT THIS FILE to update the website: contact details, prices,
//  images, hours, offers, FAQ, social links and gallery photos.
//  Every text has an English value and an optional Malayalam `ml` value.
//  Images are placeholder stock photos — replace the URLs with your
//  own photos (e.g. put files in /public/images and use "/images/x.jpg").
// ─────────────────────────────────────────────────────────────

const img = (id, w = 900) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=75&w=${w}`

export const SITE = {
  name: 'May Flower Beauty Care',
  owner: 'Mini T.P',
  tagline: 'Beauty • Care • Confidence',
  description:
    'A welcoming beauty care studio offering professional makeup, bridal styling, hair and skin care — crafted with care, just for you.',
}

// WhatsApp number: digits only with country code, e.g. "919876543210".
export const CONTACT = {
  phone: '+91 80758 42388',
  phoneTel: '+918075842388',
  whatsapp: '+91 80758 42388',
  whatsappDigits: '918075842388',
  address: 'Ohud Tower, Police Station, Kallai Rd, opp. Panniyankara Post, Panniyankara, Kozhikode, Kerala 673003',
  addressMl: 'ഓഹുദ് ടവർ, പോലീസ് സ്റ്റേഷൻ, കല്ലായി റോഡ്, പന്നിയങ്കര പോസ്റ്റിന് എതിർവശം, പന്നിയങ്കര, കോഴിക്കോട്, കേരളം 673003',
  hours: 'Monday – Saturday, 11:00 AM – 6:30 PM',
  hoursMl: 'തിങ്കൾ – ശനി, രാവിലെ 11:00 – വൈകുന്നേരം 6:30',
  mapQuery: '11.226678741219091,75.79173228650588',
  instagram: '', // e.g. 'https://instagram.com/yourpage'
  facebook: '', // e.g. 'https://facebook.com/yourpage'
}

// Used by the live "Open now / Closed" badge (India time).
// days: 0 = Sunday … 6 = Saturday
export const HOURS = {
  days: [1, 2, 3, 4, 5, 6],
  open: [11, 0],
  close: [18, 30],
  openLabel: { en: '11:00 AM', ml: 'രാവിലെ 11:00' },
  closeLabel: { en: '6:30 PM', ml: 'വൈകുന്നേരം 6:30' },
}

// Top offers banner. Set enabled:false to hide it.
export const OFFER = {
  enabled: true,
  id: 'bridal-offer', // change the id to show the banner again to people who closed it
  text: 'Bridal packages: contact us for a special offer price',
  ml: 'ബ്രൈഡൽ പാക്കേജുകൾ: പ്രത്യേക ഓഫർ വിലയ്ക്കായി ഞങ്ങളെ ബന്ധപ്പെടൂ',
  cta: 'Enquire',
  ctaMl: 'അന്വേഷിക്കൂ',
}

export const IMAGES = {
  hero: img('1487412947147-5cebf100ffc2', 1600),
  about: '/images/shop-1.jpg', // real photo of the parlour
  aboutSmall: img('1596462502278-27bfdc403348', 500),
  bridal: img('1519741497674-611481863552', 1200),
}

const ON_REQUEST = { price: 'Price on request', ml: { price: 'വില അന്വേഷിക്കുക' } }

// cat: 'ladies' | 'kids'. Prices: add e.g. price: '₹500' when ready (and ml.price).
export const SERVICES = [
  { id: 'bridal', cat: 'ladies', name: 'Bridal Makeup', desc: 'A flawless, long-lasting bridal look tailored to your outfit, skin tone and style.', image: img('1519741497674-611481863552', 700), price: 'Bridal packages — contact us for offer price',
    ml: { name: 'ബ്രൈഡൽ മേക്കപ്പ്', desc: 'നിങ്ങളുടെ വസ്ത്രത്തിനും ചർമ്മത്തിനും ശൈലിക്കും ഇണങ്ങുന്ന, ദീർഘനേരം നിലനിൽക്കുന്ന കുറ്റമറ്റ ബ്രൈഡൽ ലുക്ക്.', price: 'ബ്രൈഡൽ പാക്കേജുകൾ — ഓഫർ വിലയ്ക്ക് ബന്ധപ്പെടുക' } },
  { id: 'party', cat: 'ladies', name: 'Party Makeup', desc: 'Glamorous makeup for weddings, receptions, engagements and every celebration.', image: img('1616683693504-3ea7e9ad6fec', 700), ...ON_REQUEST,
    ml: { ...ON_REQUEST.ml, name: 'പാർട്ടി മേക്കപ്പ്', desc: 'വിവാഹം, റിസപ്ഷൻ, വിവാഹനിശ്ചയം തുടങ്ങി എല്ലാ ആഘോഷങ്ങൾക്കും ഗ്ലാമറസ് മേക്കപ്പ്.' } },
  { id: 'hairstyling', cat: 'ladies', name: 'Hair Styling', desc: 'Elegant updos, braids, curls and festive hairstyles for any occasion.', image: img('1522337360788-8b13dee7a37e', 700), ...ON_REQUEST,
    ml: { ...ON_REQUEST.ml, name: 'ഹെയർ സ്റ്റൈലിംഗ്', desc: 'ഏത് അവസരത്തിനും ചേരുന്ന അപ്ഡോകൾ, ബ്രെയ്ഡുകൾ, കേൾസ്, ഉത്സവ ഹെയർസ്റ്റൈലുകൾ.' } },
  { id: 'haircut', cat: 'ladies', name: 'Haircut and Hair Care', desc: 'Precision cuts, nourishing treatments and spa care for healthy, shiny hair.', image: img('1595476108010-b4d1f102b1b1', 700), ...ON_REQUEST,
    ml: { ...ON_REQUEST.ml, name: 'ഹെയർകട്ടും ഹെയർ കെയറും', desc: 'കൃത്യമായ കട്ടുകൾ, പോഷണ ചികിത്സകൾ, ആരോഗ്യമുള്ള തിളങ്ങുന്ന മുടിക്കായി സ്പാ പരിചരണം.' } },
  { id: 'facial', cat: 'ladies', name: 'Facial and Skin Care', desc: 'Deep-cleansing, rejuvenating facials that leave your skin fresh and glowing.', image: img('1570172619644-dfd03ed5d881', 700), ...ON_REQUEST,
    ml: { ...ON_REQUEST.ml, name: 'ഫേഷ്യലും ചർമ്മ സംരക്ഷണവും', desc: 'ആഴത്തിൽ വൃത്തിയാക്കി ചർമ്മത്തെ പുതുമയും തിളക്കവുമുള്ളതാക്കുന്ന ഫേഷ്യലുകൾ.' } },
  { id: 'cleanup', cat: 'ladies', name: 'Cleanup and Bleaching', desc: 'Gentle cleanup and bleach treatments for a clearer, brighter complexion.', image: img('1503236823255-94609f598e71', 700), ...ON_REQUEST,
    ml: { ...ON_REQUEST.ml, name: 'ക്ലീനപ്പും ബ്ലീച്ചിംഗും', desc: 'തെളിഞ്ഞതും പ്രകാശമുള്ളതുമായ മുഖച്ഛായയ്ക്കായി സൗമ്യമായ ക്ലീനപ്പ്, ബ്ലീച്ച് ചികിത്സകൾ.' } },
  { id: 'nails', cat: 'ladies', name: 'Manicure and Pedicure', desc: 'Relaxing hand and foot care with shaping, polish and nail art.', image: img('1610992015732-2449b76344bc', 700), ...ON_REQUEST,
    ml: { ...ON_REQUEST.ml, name: 'മാനിക്യൂറും പെഡിക്യൂറും', desc: 'ആകൃതി വരുത്തൽ, പോളിഷ്, നെയിൽ ആർട്ട് എന്നിവയോടുകൂടിയ വിശ്രമദായകമായ കൈ-കാൽ പരിചരണം.' } },
  { id: 'threading', cat: 'ladies', name: 'Eyebrow Threading', desc: 'Clean, precise brow shaping and facial threading with a gentle touch.', image: img('1487412947147-5cebf100ffc2', 700), ...ON_REQUEST,
    ml: { ...ON_REQUEST.ml, name: 'ഐബ്രോ ത്രെഡിംഗ്', desc: 'സൗമ്യമായ സ്പർശത്തോടെ വൃത്തിയുള്ള, കൃത്യമായ പുരികവും മുഖവും ത്രെഡിംഗ്.' } },
  { id: 'waxing', cat: 'ladies', name: 'Waxing', desc: 'Smooth, comfortable waxing using quality products and hygienic practice.', image: img('1522335789203-aabd1fc54bc9', 700), ...ON_REQUEST,
    ml: { ...ON_REQUEST.ml, name: 'വാക്സിംഗ്', desc: 'ഗുണമേന്മയുള്ള ഉൽപ്പന്നങ്ങളും ശുചിത്വവും ഉപയോഗിച്ച് മിനുസമാർന്ന, സുഖകരമായ വാക്സിംഗ്.' } },
  { id: 'saree', cat: 'ladies', name: 'Saree Draping', desc: 'Perfectly pleated, beautifully draped sarees for weddings and festive days.', image: img('1600948836101-f9ffda59d250', 700), ...ON_REQUEST,
    ml: { ...ON_REQUEST.ml, name: 'സാരി ഡ്രേപ്പിംഗ്', desc: 'വിവാഹങ്ങൾക്കും ആഘോഷദിനങ്ങൾക്കും ഭംഗിയായി ഞൊറിഞ്ഞുടുക്കുന്ന സാരി.' } },

  // Kids — sample services; edit names, descriptions and photos to match what you offer.
  { id: 'kids-haircut', cat: 'kids', name: 'Kids Haircut', desc: 'Gentle, fuss-free haircuts for little ones.', image: img('1522337360788-8b13dee7a37e', 700), ...ON_REQUEST,
    ml: { ...ON_REQUEST.ml, name: 'കുട്ടികളുടെ ഹെയർകട്ട്', desc: 'കുട്ടികൾക്ക് സൗമ്യവും ഭയമില്ലാത്തതുമായ ഹെയർകട്ട്.' } },
  { id: 'kids-hair', cat: 'kids', name: 'Kids Hair Styling', desc: 'Pretty braids and hairstyles for school, functions and celebrations.', image: img('1595476108010-b4d1f102b1b1', 700), ...ON_REQUEST,
    ml: { ...ON_REQUEST.ml, name: 'കുട്ടികളുടെ ഹെയർ സ്റ്റൈലിംഗ്', desc: 'സ്കൂൾ, പരിപാടികൾ, ആഘോഷങ്ങൾ എന്നിവയ്ക്ക് ഭംഗിയുള്ള ഹെയർസ്റ്റൈലുകൾ.' } },
  { id: 'kids-makeup', cat: 'kids', name: 'Kids Party Makeup', desc: 'Light, skin-friendly makeup for birthdays and special occasions.', image: img('1616683693504-3ea7e9ad6fec', 700), ...ON_REQUEST,
    ml: { ...ON_REQUEST.ml, name: 'കുട്ടികളുടെ പാർട്ടി മേക്കപ്പ്', desc: 'ജന്മദിനങ്ങൾക്കും പരിപാടികൾക്കും ലഘുവായ, ചർമ്മസൗഹൃദ മേക്കപ്പ്.' } },
  { id: 'kids-nails', cat: 'kids', name: 'Kids Manicure', desc: 'Gentle nail care and simple polish for tiny hands.', image: img('1610992015732-2449b76344bc', 700), ...ON_REQUEST,
    ml: { ...ON_REQUEST.ml, name: 'കുട്ടികളുടെ മാനിക്യൂർ', desc: 'കുഞ്ഞുകൈകൾക്ക് സൗമ്യമായ നെയിൽ കെയറും ലളിതമായ പോളിഷും.' } },
]

export const VALUES = [
  { icon: 'HeartHandshake', title: 'Professional Care', desc: 'Trained hands and a gentle approach in every treatment.',
    ml: { title: 'പ്രൊഫഷണൽ പരിചരണം', desc: 'ഓരോ ചികിത്സയിലും പരിശീലനം നേടിയ കൈകളും സൗമ്യമായ സമീപനവും.' } },
  { icon: 'Gem', title: 'Quality Products', desc: 'Trusted, skin-friendly products chosen for lasting results.',
    ml: { title: 'ഗുണമേന്മയുള്ള ഉൽപ്പന്നങ്ങൾ', desc: 'ദീർഘകാല ഫലത്തിനായി തിരഞ്ഞെടുത്ത, ചർമ്മത്തിന് ഇണങ്ങുന്ന വിശ്വസ്ത ഉൽപ്പന്നങ്ങൾ.' } },
  { icon: 'Sparkles', title: 'Personalized Service', desc: 'Every look is tailored to you, your skin and your story.',
    ml: { title: 'വ്യക്തിഗത സേവനം', desc: 'നിങ്ങൾക്കും നിങ്ങളുടെ ചർമ്മത്തിനും അനുയോജ്യമായ രീതിയിൽ ഓരോ ലുക്കും.' } },
]

export const GALLERY = [
  { src: img('1519741497674-611481863552', 900), alt: 'Bride holding a bouquet in warm light', span: 'row-span-2' },
  { src: img('1487412947147-5cebf100ffc2', 900), alt: 'Makeup artist applying lipstick' },
  { src: img('1610992015732-2449b76344bc', 900), alt: 'Softly manicured hands' },
  { src: img('1522337360788-8b13dee7a37e', 900), alt: 'Long wavy hair against a pink wall', span: 'row-span-2' },
  { src: img('1570172619644-dfd03ed5d881', 900), alt: 'Client enjoying a facial mask treatment' },
  { src: img('1616683693504-3ea7e9ad6fec', 900), alt: 'Bold red lip and elegant makeup look' },
  { src: img('1604654894610-df63bc536371', 900), alt: 'Glossy nail art design' },
  { src: img('1487530811176-3780de880c2d', 900), alt: 'Bridal bouquet of roses and wildflowers', span: 'row-span-2' },
  { src: '/images/shop-1.jpg', alt: 'Inside May Flower Beauty Care — mirror stations and styling chairs', span: 'row-span-2' },
  { src: img('1596462502278-27bfdc403348', 900), alt: 'Rose-toned makeup brushes and cosmetics' },
  { src: img('1595476108010-b4d1f102b1b1', 900), alt: 'Stylist caring for a client\'s hair at the wash basin' },
  { src: img('1522335789203-aabd1fc54bc9', 900), alt: 'Flat lay of blush and bronzer makeup' },
]

// Before / after slider. When you have real photos, set `before` and `after` to your
// own image paths and remove `beforeFilter` / `sample`.
export const BEFORE_AFTER = [
  { label: 'Makeup transformation', ml: { label: 'മേക്കപ്പ് മാറ്റം' },
    after: img('1487412947147-5cebf100ffc2', 1000), before: img('1487412947147-5cebf100ffc2', 1000),
    beforeFilter: 'grayscale(1) brightness(.85) contrast(.85) blur(.4px)', sample: true },
  { label: 'Hair transformation', ml: { label: 'ഹെയർ മാറ്റം' },
    after: img('1522337360788-8b13dee7a37e', 1000), before: img('1522337360788-8b13dee7a37e', 1000),
    beforeFilter: 'grayscale(1) brightness(.8) contrast(.8) blur(.4px)', sample: true },
]

export const WHY = [
  { icon: 'Award', title: 'Experienced Beauty Professionals', desc: 'Skilled artists who stay current with the latest techniques and trends.',
    ml: { title: 'പരിചയസമ്പന്നരായ ബ്യൂട്ടി പ്രൊഫഷണലുകൾ', desc: 'ഏറ്റവും പുതിയ രീതികളും ട്രെൻഡുകളും അറിയുന്ന വൈദഗ്ധ്യമുള്ള ആർട്ടിസ്റ്റുകൾ.' } },
  { icon: 'ShieldCheck', title: 'Hygiene and Customer Care', desc: 'Clean, sanitised tools and a careful, respectful service every visit.',
    ml: { title: 'ശുചിത്വവും ഉപഭോക്തൃ പരിചരണവും', desc: 'ഓരോ സന്ദർശനത്തിലും വൃത്തിയുള്ള ഉപകരണങ്ങളും ശ്രദ്ധയും ബഹുമാനവുമുള്ള സേവനവും.' } },
  { icon: 'Palette', title: 'Personalized Beauty Services', desc: 'Looks and treatments designed around your features and preferences.',
    ml: { title: 'വ്യക്തിഗത സൗന്ദര്യ സേവനങ്ങൾ', desc: 'നിങ്ങളുടെ മുഖഭാവത്തിനും ഇഷ്ടങ്ങൾക്കും അനുസരിച്ച് രൂപകൽപ്പന ചെയ്ത ലുക്കുകളും ചികിത്സകളും.' } },
  { icon: 'Flower2', title: 'A Relaxing Beauty Experience', desc: 'A calm, welcoming space where you can unwind and feel pampered.',
    ml: { title: 'വിശ്രമദായകമായ സൗന്ദര്യ അനുഭവം', desc: 'ശാന്തവും സ്വാഗതാർഹവുമായ അന്തരീക്ഷത്തിൽ വിശ്രമിക്കാനും ലാളിക്കപ്പെടാനും.' } },
]

// Google reviews summary + link. Update `rating` / `count` when they change.
export const GOOGLE = {
  rating: 5.0,
  count: 14,
  url: 'https://maps.app.goo.gl/8jqrZy9mRA6tn6bS9',
}

// Real Google reviews, copied from the public Google Maps listing.
// To add more: copy the reviewer's name, rating and text exactly as shown on Google.
export const TESTIMONIALS = [
  {
    name: 'Nayana Narayanan',
    stars: 5,
    when: 'a month ago',
    ml: { when: 'ഒരു മാസം മുമ്പ്' },
    text: 'Fantastic service. I have been q customer since a decade and everytime I get excellent satisfaction. Best part i like about Ms Mini is that she never comments on our disadvantages which makes her very comfortable to go to. I would recommend this to everyone who knows what they want.',
  },
]

// Bridal package builder options
export const BRIDAL_OPTIONS = [
  { id: 'makeup', en: 'Bridal makeup', ml: 'ബ്രൈഡൽ മേക്കപ്പ്' },
  { id: 'hair', en: 'Bridal hairstyling', ml: 'ബ്രൈഡൽ ഹെയർ സ്റ്റൈലിംഗ്' },
  { id: 'saree', en: 'Saree draping', ml: 'സാരി ഡ്രേപ്പിംഗ്' },
  { id: 'facial', en: 'Facial & skin prep', ml: 'ഫേഷ്യൽ & ചർമ്മ ഒരുക്കം' },
  { id: 'nails', en: 'Manicure & pedicure', ml: 'മാനിക്യൂർ & പെഡിക്യൂർ' },
  { id: 'brows', en: 'Eyebrow threading', ml: 'ഐബ്രോ ത്രെഡിംഗ്' },
  { id: 'wax', en: 'Waxing', ml: 'വാക്സിംഗ്' },
  { id: 'family', en: 'Party makeup for family', ml: 'കുടുംബാംഗങ്ങൾക്ക് പാർട്ടി മേക്കപ്പ്' },
]

export const FAQ = [
  { q: 'How do I book an appointment?',
    a: 'Use the form on this page, tap “Book via WhatsApp”, or call us during opening hours. Your appointment is confirmed only after we reply.',
    ml: { q: 'അപ്പോയിന്റ്മെന്റ് എങ്ങനെ ബുക്ക് ചെയ്യാം?', a: 'ഈ പേജിലെ ഫോം ഉപയോഗിക്കുക, “വാട്സ്ആപ്പ് വഴി ബുക്ക് ചെയ്യൂ” അമർത്തുക, അല്ലെങ്കിൽ പ്രവൃത്തി സമയത്ത് ഞങ്ങളെ വിളിക്കുക. ഞങ്ങൾ മറുപടി നൽകിയതിനുശേഷം മാത്രമേ അപ്പോയിന്റ്മെന്റ് ഉറപ്പാകൂ.' } },
  { q: 'What are your opening hours?',
    a: 'We are open Monday to Saturday, 11:00 AM to 6:30 PM.',
    ml: { q: 'നിങ്ങളുടെ പ്രവൃത്തി സമയം എപ്പോഴാണ്?', a: 'തിങ്കൾ മുതൽ ശനി വരെ, രാവിലെ 11:00 മുതൽ വൈകുന്നേരം 6:30 വരെ ഞങ്ങൾ തുറന്നിരിക്കും.' } },
  { q: 'Do you offer bridal packages?',
    a: 'Yes. Bridal packages are priced individually — use the bridal package builder or message us on WhatsApp to get your offer price.',
    ml: { q: 'ബ്രൈഡൽ പാക്കേജുകൾ ഉണ്ടോ?', a: 'ഉണ്ട്. ബ്രൈഡൽ പാക്കേജുകൾക്ക് വെവ്വേറെയാണ് വില — ബ്രൈഡൽ പാക്കേജ് ബിൽഡർ ഉപയോഗിക്കുകയോ വാട്സ്ആപ്പിൽ സന്ദേശമയയ്ക്കുകയോ ചെയ്ത് ഓഫർ വില അറിയൂ.' } },
  { q: 'Can I discuss my bridal look before the wedding?',
    a: 'Of course. Message or call us to talk about your look, your outfit and what we can arrange before your big day.',
    ml: { q: 'വിവാഹത്തിന് മുമ്പ് എന്റെ ബ്രൈഡൽ ലുക്കിനെക്കുറിച്ച് സംസാരിക്കാമോ?', a: 'തീർച്ചയായും. നിങ്ങളുടെ ലുക്കിനെയും വസ്ത്രത്തെയും വിവാഹത്തിന് മുമ്പ് ഞങ്ങൾക്ക് ഒരുക്കാവുന്നതിനെയും കുറിച്ച് സംസാരിക്കാൻ സന്ദേശമയയ്ക്കുകയോ വിളിക്കുകയോ ചെയ്യൂ.' } },
  { q: 'Do you serve kids as well?',
    a: 'Yes — we are a ladies and kids beauty care. See the Kids tab under Services.',
    ml: { q: 'കുട്ടികൾക്കും സേവനം ഉണ്ടോ?', a: 'ഉണ്ട് — ഞങ്ങൾ വനിതകൾക്കും കുട്ടികൾക്കുമുള്ള ബ്യൂട്ടി കെയറാണ്. സേവനങ്ങളിലെ “കുട്ടികൾ” ടാബ് കാണൂ.' } },
  { q: 'How do you maintain hygiene?',
    a: 'We follow careful hygiene practices and keep our tools clean for every client.',
    ml: { q: 'ശുചിത്വം എങ്ങനെ ഉറപ്പാക്കുന്നു?', a: 'ശുചിത്വം ശ്രദ്ധയോടെ പാലിക്കുകയും ഓരോ ഉപഭോക്താവിനും ഉപകരണങ്ങൾ വൃത്തിയായി സൂക്ഷിക്കുകയും ചെയ്യുന്നു.' } },
  { q: 'What are your prices?',
    a: 'Prices depend on the service and the look you want. Message us on WhatsApp for a quote.',
    ml: { q: 'നിങ്ങളുടെ നിരക്കുകൾ എന്തൊക്കെയാണ്?', a: 'സേവനത്തെയും നിങ്ങൾ ആഗ്രഹിക്കുന്ന ലുക്കിനെയും ആശ്രയിച്ചാണ് നിരക്ക്. ക്വോട്ടിനായി വാട്സ്ആപ്പിൽ സന്ദേശമയയ്ക്കൂ.' } },
  { q: 'Where are you located?',
    a: 'Ohud Tower, Kallai Road, opposite Panniyankara Post, Kozhikode — see the map in the Contact section.',
    ml: { q: 'നിങ്ങൾ എവിടെയാണ്?', a: 'ഓഹുദ് ടവർ, കല്ലായി റോഡ്, പന്നിയങ്കര പോസ്റ്റിന് എതിർവശം, കോഴിക്കോട് — ബന്ധപ്പെടുക വിഭാഗത്തിലെ മാപ്പ് കാണൂ.' } },
]
