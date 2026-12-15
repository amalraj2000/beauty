import { useState } from 'react'
import { MoveHorizontal } from 'lucide-react'
import { BEFORE_AFTER } from '../data/siteData'
import { useLang } from '../i18n'
import { Reveal } from './ui'

function Slider({ item }) {
  const { t, loc } = useLang()
  const [pos, setPos] = useState(50)
  const label = loc(item, 'label')
  return (
    <Reveal from="zoom">
      <div className="relative aspect-[4/5] select-none overflow-hidden rounded-3xl shadow-xl shadow-rose/15 sm:aspect-[4/3]">
        <img src={item.after} alt={`${label} — after`} loading="lazy" draggable="false" className="absolute inset-0 h-full w-full object-cover" />
        <img
          src={item.before}
          alt={`${label} — before`}
          loading="lazy"
          draggable="false"
          className="absolute inset-0 h-full w-full object-cover"
          style={{ clipPath: `inset(0 ${100 - pos}% 0 0)`, filter: item.beforeFilter }}
        />
        <span className="absolute left-3 top-3 rounded-full bg-cocoa/70 px-3 py-1 text-xs text-white">{t('Before', 'മുമ്പ്')}</span>
        <span className="absolute right-3 top-3 rounded-full bg-cocoa/70 px-3 py-1 text-xs text-white">{t('After', 'ശേഷം')}</span>
        {item.sample && (
          <span className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-white/85 px-3 py-1 text-[0.7rem] text-cocoa">
            {t('Sample image', 'മാതൃകാ ചിത്രം')}
          </span>
        )}
        <div className="pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow-[0_0_12px_rgba(0,0,0,.4)]" style={{ left: `${pos}%` }}>
          <span className="rose-gold-bg absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-white shadow-lg ring-4 ring-white/70">
            <MoveHorizontal className="h-5 w-5" aria-hidden="true" />
          </span>
        </div>
        <input
          type="range"
          min="0"
          max="100"
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-label={`${label}: ${t('drag to compare before and after', 'മുമ്പും ശേഷവും താരതമ്യം ചെയ്യാൻ വലിക്കൂ')}`}
          className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
          style={{ touchAction: 'pan-y' }}
        />
      </div>
      <p className="mt-3 text-center font-serif text-xl">{label}</p>
    </Reveal>
  )
}

export default function BeforeAfter() {
  const { t } = useLang()
  return (
    <div className="mt-20">
      <div className="mb-8 text-center">
        <h3 className="text-3xl font-semibold sm:text-4xl">{t('Before & After', 'മുമ്പും ശേഷവും')}</h3>
        <p className="mt-2 text-sm text-cocoa-soft">{t('Drag the handle to see the transformation.', 'മാറ്റം കാണാൻ ഹാൻഡിൽ വലിക്കൂ.')}</p>
      </div>
      <div className="grid gap-8 md:grid-cols-2">
        {BEFORE_AFTER.map((b) => <Slider key={b.label} item={b} />)}
      </div>
    </div>
  )
}
