// Beauty tips / blog posts. Add a new object to publish another article.
// These are general tips — skin and hair differ, so keep the disclaimer on the page.

const img = (id, w = 1200) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=75&w=${w}`

export const TIPS = [
  {
    slug: 'bridal-skin-care',
    image: img('1570172619644-dfd03ed5d881'),
    minutes: 3,
    title: 'Bridal skin care: what to start before the wedding',
    excerpt: 'Simple habits that help your skin look its best on the big day.',
    body: [
      'Start early and keep it simple. A gentle cleanser, a moisturiser that suits your skin and daily sun protection do more than a long list of new products.',
      'Avoid trying harsh or brand-new products right before your wedding. If something is new to your skin, introduce it weeks ahead — not the week of the event.',
      'Drink enough water, sleep well and eat fresh food. Then talk to your makeup artist about your skin type so the base can be planned around it.',
    ],
    ml: {
      title: 'ബ്രൈഡൽ സ്കിൻ കെയർ: വിവാഹത്തിന് മുമ്പ് എന്തൊക്കെ തുടങ്ങാം',
      excerpt: 'വിവാഹദിനത്തിൽ ചർമ്മം ഏറ്റവും മനോഹരമായി കാണാൻ സഹായിക്കുന്ന ലളിതമായ ശീലങ്ങൾ.',
      body: [
        'നേരത്തെ തുടങ്ങൂ, ലളിതമായി സൂക്ഷിക്കൂ. സൗമ്യമായ ക്ലെൻസർ, ചർമ്മത്തിന് ഇണങ്ങുന്ന മോയിസ്ചറൈസർ, ദിവസേനയുള്ള സൂര്യസംരക്ഷണം — ഇവ പുതിയ ഉൽപ്പന്നങ്ങളുടെ നീണ്ട പട്ടികയേക്കാൾ ഗുണം ചെയ്യും.',
        'വിവാഹത്തിന് തൊട്ടുമുമ്പ് കടുപ്പമുള്ളതോ തീർത്തും പുതിയതോ ആയ ഉൽപ്പന്നങ്ങൾ പരീക്ഷിക്കരുത്. ചർമ്മത്തിന് പുതിയതാണെങ്കിൽ ആഴ്ചകൾക്ക് മുമ്പേ തുടങ്ങൂ.',
        'ആവശ്യത്തിന് വെള്ളം കുടിക്കുക, നന്നായി ഉറങ്ങുക, പുതിയ ഭക്ഷണം കഴിക്കുക. തുടർന്ന് നിങ്ങളുടെ ചർമ്മത്തിന്റെ തരത്തെക്കുറിച്ച് മേക്കപ്പ് ആർട്ടിസ്റ്റിനോട് സംസാരിക്കൂ.',
      ],
    },
  },
  {
    slug: 'healthy-hair-routine',
    image: img('1522337360788-8b13dee7a37e'),
    minutes: 3,
    title: 'A healthy hair routine you can follow at home',
    excerpt: 'Easy habits for stronger, shinier hair — no complicated products needed.',
    body: [
      'Wash with a gentle shampoo as often as your scalp needs, and condition the lengths rather than the roots. Pat hair dry with a soft towel instead of rubbing.',
      'Go easy on heat styling. When you do use it, keep the temperature moderate and let hair dry most of the way first.',
      'Regular trims keep ends neat and help hair look healthier. Ask your stylist how often is right for your hair length and condition.',
    ],
    ml: {
      title: 'വീട്ടിൽ പിന്തുടരാവുന്ന ആരോഗ്യകരമായ ഹെയർ റൂട്ടീൻ',
      excerpt: 'കരുത്തുറ്റതും തിളക്കമുള്ളതുമായ മുടിക്ക് എളുപ്പത്തിലുള്ള ശീലങ്ങൾ — സങ്കീർണമായ ഉൽപ്പന്നങ്ങൾ വേണ്ട.',
      body: [
        'തലയോട്ടിക്ക് ആവശ്യമുള്ളത്ര തവണ സൗമ്യമായ ഷാംപൂ ഉപയോഗിക്കുക; കണ്ടീഷണർ വേരുകളിലല്ല, മുടിയുടെ നീളത്തിൽ പുരട്ടുക. തടവാതെ മൃദുവായ ടവൽ കൊണ്ട് ഒപ്പിയെടുക്കുക.',
        'ഹീറ്റ് സ്റ്റൈലിംഗ് കുറയ്ക്കുക. ഉപയോഗിക്കുമ്പോൾ മിതമായ ചൂട് മതി, മുടി മുക്കാൽ ഭാഗം ഉണങ്ങിയ ശേഷം മാത്രം.',
        'കൃത്യമായ ഇടവേളകളിൽ ട്രിം ചെയ്താൽ അറ്റങ്ങൾ വൃത്തിയായിരിക്കുകയും മുടി ആരോഗ്യമുള്ളതായി തോന്നുകയും ചെയ്യും. നിങ്ങളുടെ മുടിക്ക് എത്ര ഇടവേള വേണമെന്ന് സ്റ്റൈലിസ്റ്റിനോട് ചോദിക്കൂ.',
      ],
    },
  },
  {
    slug: 'long-lasting-makeup',
    image: img('1487412947147-5cebf100ffc2'),
    minutes: 3,
    title: 'How to make your makeup last all day',
    excerpt: 'Prep, set and touch up — tips for a look that stays fresh through the event.',
    body: [
      'Great makeup starts with good prep: cleanse, moisturise and let the products settle before the base goes on.',
      'Set your makeup lightly with powder where you tend to shine, and choose long-wear formulas for eyes and lips on long days.',
      'Carry a small touch-up kit — blotting paper, lip colour and a compact — and keep hydrated through the day.',
    ],
    ml: {
      title: 'മേക്കപ്പ് ദിവസം മുഴുവൻ നിലനിൽക്കാൻ',
      excerpt: 'ഒരുക്കം, സെറ്റിംഗ്, ടച്ച്-അപ്പ് — പരിപാടി കഴിയുംവരെ പുതുമയോടെ നിൽക്കുന്ന ലുക്കിനുള്ള ടിപ്സ്.',
      body: [
        'നല്ല മേക്കപ്പ് തുടങ്ങുന്നത് നല്ല ഒരുക്കത്തിൽ നിന്നാണ്: ക്ലെൻസ് ചെയ്യുക, മോയിസ്ചറൈസ് ചെയ്യുക, ബേസ് ഇടുന്നതിന് മുമ്പ് ഉൽപ്പന്നങ്ങൾ ചർമ്മത്തിൽ ഇരിക്കാൻ അനുവദിക്കുക.',
        'എണ്ണമയം വരുന്ന ഭാഗങ്ങളിൽ പൗഡർ കൊണ്ട് ലഘുവായി സെറ്റ് ചെയ്യുക; നീണ്ട ദിവസങ്ങളിൽ കണ്ണിനും ചുണ്ടിനും ലോങ്-വെയർ ഉൽപ്പന്നങ്ങൾ തിരഞ്ഞെടുക്കുക.',
        'ബ്ലോട്ടിംഗ് പേപ്പർ, ലിപ് കളർ, കോംപാക്ട് എന്നിവയടങ്ങിയ ചെറിയ ടച്ച്-അപ്പ് കിറ്റ് കയ്യിൽ കരുതുക, ദിവസം മുഴുവൻ വെള്ളം കുടിക്കുക.',
      ],
    },
  },
  {
    slug: 'simple-glow-routine',
    image: img('1596462502278-27bfdc403348'),
    minutes: 2,
    title: 'A simple glow routine for busy days',
    excerpt: 'Three steps and a few habits for fresh-looking skin, even when you are short on time.',
    body: [
      'Cleanse in the morning and evening, moisturise, and use sunscreen in the daytime. That short routine covers the basics.',
      'Remove makeup before bed — your skin repairs itself overnight and does best when it is clean.',
      'For specific concerns such as acne, pigmentation or sensitivity, visit us or a skin professional rather than guessing with products.',
    ],
    ml: {
      title: 'തിരക്കുള്ള ദിവസങ്ങൾക്കുള്ള ലളിതമായ ഗ്ലോ റൂട്ടീൻ',
      excerpt: 'സമയം കുറവാണെങ്കിലും പുതുമയുള്ള ചർമ്മത്തിന് മൂന്ന് ഘട്ടങ്ങളും കുറച്ച് ശീലങ്ങളും.',
      body: [
        'രാവിലെയും വൈകുന്നേരവും ക്ലെൻസ് ചെയ്യുക, മോയിസ്ചറൈസ് ചെയ്യുക, പകൽ സൺസ്ക്രീൻ ഉപയോഗിക്കുക. ഈ ചെറിയ റൂട്ടീൻ അടിസ്ഥാന കാര്യങ്ങൾ ഉൾക്കൊള്ളുന്നു.',
        'ഉറങ്ങുംമുമ്പ് മേക്കപ്പ് നീക്കം ചെയ്യുക — രാത്രിയിലാണ് ചർമ്മം സ്വയം ശരിയാകുന്നത്; വൃത്തിയുള്ള ചർമ്മത്തിൽ അത് നന്നായി നടക്കും.',
        'മുഖക്കുരു, പിഗ്മെന്റേഷൻ, സെൻസിറ്റിവിറ്റി തുടങ്ങിയ പ്രത്യേക പ്രശ്നങ്ങൾക്ക് ഉൽപ്പന്നങ്ങൾ ഊഹിച്ച് ഉപയോഗിക്കാതെ ഞങ്ങളെയോ ഒരു സ്കിൻ വിദഗ്ധനെയോ സമീപിക്കൂ.',
      ],
    },
  },
]
