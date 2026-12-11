// ─────────────────────────────────────────────────────────────
//  EDIT THIS FILE to update the website: contact details, prices,
//  images, hours, social links and gallery photos.
//  Images are placeholder stock photos — replace the URLs with your
//  own photos (e.g. put files in /public/images and use "/images/x.jpg").
// ─────────────────────────────────────────────────────────────

const img = (id, w = 900) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=75&w=${w}`

export const SITE = {
  owner: 'Mini T.P',
  name: 'May Flower Beauty Care',
  tagline: 'Beauty • Care • Confidence',
  description:
    'A welcoming beauty care studio offering professional makeup, bridal styling, hair and skin care — crafted with care, just for you.',
}

// Leave placeholders as-is until real details are available.
// WhatsApp number: digits only with country code, e.g. "919876543210".
export const CONTACT = {
  phone: '+91 80758 42388',
  whatsapp: '+91 80758 42388',
  whatsappDigits: '918075842388', // e.g. '919876543210'  → enables the WhatsApp buttons
  address: 'Ohud Tower, Police Station, Kallai Rd, opp. Panniyankara Post, Panniyankara, Kozhikode, Kerala 673003',
  hours: 'Monday – Saturday, 11:00 AM – 6:30 PM',
  mapQuery: '11.226678741219091,75.79173228650588', // e.g. 'May Flower Beauty Care, Your City'  → enables the map
  instagram: '', // e.g. 'https://instagram.com/yourpage'
  facebook: '', // e.g. 'https://facebook.com/yourpage'
}

export const IMAGES = {
  hero: img('1487412947147-5cebf100ffc2', 1600),
  about: img('1521590832167-7bcbfaa6381f', 900),
  aboutSmall: img('1596462502278-27bfdc403348', 500),
  bridal: img('1519741497674-611481863552', 1200),
}

export const PRICE_PLACEHOLDER = 'Price on request'

export const SERVICES = [
  { name: 'Bridal Makeup', desc: 'A flawless, long-lasting bridal look tailored to your outfit, skin tone and style.', image: img('1519741497674-611481863552', 700), price: PRICE_PLACEHOLDER },
  { name: 'Party Makeup', desc: 'Glamorous makeup for weddings, receptions, engagements and every celebration.', image: img('1616683693504-3ea7e9ad6fec', 700), price: PRICE_PLACEHOLDER },
  { name: 'Hair Styling', desc: 'Elegant updos, braids, curls and festive hairstyles for any occasion.', image: img('1522337360788-8b13dee7a37e', 700), price: PRICE_PLACEHOLDER },
  { name: 'Haircut and Hair Care', desc: 'Precision cuts, nourishing treatments and spa care for healthy, shiny hair.', image: img('1595476108010-b4d1f102b1b1', 700), price: PRICE_PLACEHOLDER },
  { name: 'Facial and Skin Care', desc: 'Deep-cleansing, rejuvenating facials that leave your skin fresh and glowing.', image: img('1570172619644-dfd03ed5d881', 700), price: PRICE_PLACEHOLDER },
  { name: 'Cleanup and Bleaching', desc: 'Gentle cleanup and bleach treatments for a clearer, brighter complexion.', image: img('1503236823255-94609f598e71', 700), price: PRICE_PLACEHOLDER },
  { name: 'Manicure and Pedicure', desc: 'Relaxing hand and foot care with shaping, polish and nail art.', image: img('1610992015732-2449b76344bc', 700), price: PRICE_PLACEHOLDER },
  { name: 'Eyebrow Threading', desc: 'Clean, precise brow shaping and facial threading with a gentle touch.', image: img('1487412947147-5cebf100ffc2', 700), price: PRICE_PLACEHOLDER },
  { name: 'Waxing', desc: 'Smooth, comfortable waxing using quality products and hygienic practice.', image: img('1522335789203-aabd1fc54bc9', 700), price: PRICE_PLACEHOLDER },
  { name: 'Saree Draping', desc: 'Perfectly pleated, beautifully draped sarees for weddings and festive days.', image: img('1600948836101-f9ffda59d250', 700), price: PRICE_PLACEHOLDER },
]

export const VALUES = [
  { icon: 'HeartHandshake', title: 'Professional Care', desc: 'Trained hands and a gentle approach in every treatment.' },
  { icon: 'Gem', title: 'Quality Products', desc: 'Trusted, skin-friendly products chosen for lasting results.' },
  { icon: 'Sparkles', title: 'Personalized Service', desc: 'Every look is tailored to you, your skin and your story.' },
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
  { src: img('1521590832167-7bcbfaa6381f', 900), alt: 'Bright salon interior with styling chairs' },
  { src: img('1596462502278-27bfdc403348', 900), alt: 'Rose-toned makeup brushes and cosmetics' },
  { src: img('1595476108010-b4d1f102b1b1', 900), alt: 'Stylist caring for a client\'s hair at the wash basin' },
  { src: img('1522335789203-aabd1fc54bc9', 900), alt: 'Flat lay of blush and bronzer makeup' },
]

export const WHY = [
  { icon: 'Award', title: 'Experienced Beauty Professionals', desc: 'Skilled artists who stay current with the latest techniques and trends.' },
  { icon: 'ShieldCheck', title: 'Hygiene and Customer Care', desc: 'Clean, sanitised tools and a careful, respectful service every visit.' },
  { icon: 'Palette', title: 'Personalized Beauty Services', desc: 'Looks and treatments designed around your features and preferences.' },
  { icon: 'Flower2', title: 'A Relaxing Beauty Experience', desc: 'A calm, welcoming space where you can unwind and feel pampered.' },
]

// Google reviews summary + link. Update `rating` / `count` when they change.
export const GOOGLE = {
  rating: 5.0,
  count: 14,
  // Opens the parlour's Google Maps listing (reviews tab is one click away).
  // Tip: replace with the short "share" link from Google Maps for the exact listing.
  url: 'https://maps.app.goo.gl/8jqrZy9mRA6tn6bS9',
}

// Real Google reviews, copied from the public Google Maps listing.
// To add more: copy the reviewer's name, rating and text exactly as shown on Google.
export const TESTIMONIALS = [
  {
    name: 'Nayana Narayanan',
    stars: 5,
    when: 'a month ago',
    text: 'Fantastic service. I have been q customer since a decade and everytime I get excellent satisfaction. Best part i like about Ms Mini is that she never comments on our disadvantages which makes her very comfortable to go to. I would recommend this to everyone who knows what they want.',
  },
]
