import { useEffect, useRef } from 'react'
import { CONTACT } from '../data/siteData'

export function whatsappLink(message) {
  const text = encodeURIComponent(message)
  return `https://wa.me/${CONTACT.whatsappDigits || ''}?text=${text}`
}

export const DEFAULT_ENQUIRY =
  'Hello May Flower Beauty Care, I would like to book an appointment.'

/** Fades children in when they scroll into view. */
export function Reveal({ as: Tag = 'div', from = 'up', delay = 0, className = '', children, ...rest }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (!('IntersectionObserver' in window)) {
      el.classList.add('is-visible')
      return
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add('is-visible')
          io.disconnect()
        }
      },
      { threshold: 0.12 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <Tag ref={ref} className={`reveal ${from !== 'up' ? `from-${from}` : ''} ${className}`} style={{ transitionDelay: `${delay}ms` }} {...rest}>
      {children}
    </Tag>
  )
}

export function SectionHeading({ eyebrow, title, children, align = 'center', light = false }) {
  return (
    <Reveal className={`mb-12 max-w-2xl ${align === 'center' ? 'mx-auto text-center' : ''}`}>
      <p className={`mb-3 text-xs font-medium uppercase tracking-[0.3em] ${light ? 'text-rose-light' : 'text-rose'}`}>
        {eyebrow}
      </p>
      <h2 className={`text-4xl sm:text-5xl font-semibold ${light ? 'text-cream' : 'text-cocoa'}`}>{title}</h2>
      <div className={`mt-5 flex items-center gap-3 ${align === 'center' ? 'justify-center' : ''}`}>
        <span className="h-px w-12 rose-gold-bg" />
        <span className="h-1.5 w-1.5 rotate-45 rose-gold-bg" />
        <span className="h-px w-12 rose-gold-bg" />
      </div>
      {children && <p className={`mt-5 text-base leading-relaxed ${light ? 'text-blush-deep' : 'text-cocoa-soft'}`}>{children}</p>}
    </Reveal>
  )
}

export function Button({ href, onClick, variant = 'primary', className = '', children, ...rest }) {
  const base =
    'btn-shine inline-flex items-center justify-center gap-2 rounded-full px-7 py-3 text-sm font-medium tracking-wide transition-all duration-300 hover:-translate-y-0.5 cursor-pointer'
  const styles = {
    primary: 'rose-gold-bg text-white shadow-lg shadow-rose/25 hover:shadow-xl hover:shadow-rose/40',
    outline: 'border border-rose text-rose-dark hover:bg-rose hover:text-white',
    light: 'border border-white/70 text-white hover:bg-white hover:text-rose-dark',
  }
  const cls = `${base} ${styles[variant]} ${className}`
  return href ? (
    <a href={href} className={cls} {...rest}>{children}</a>
  ) : (
    <button onClick={onClick} className={cls} {...rest}>{children}</button>
  )
}

export function SocialIcon({ name, className = 'h-5 w-5' }) {
  // Inline brand icons (not included in lucide-react)
  if (name === 'instagram')
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    )
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z" strokeLinejoin="round" />
    </svg>
  )
}

export function WhatsAppIcon({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.95L2 22l5.2-1.5A9.9 9.9 0 1 0 12.04 2zm0 18.1a8.2 8.2 0 0 1-4.2-1.15l-.3-.18-3.08.9.9-3-.2-.31a8.2 8.2 0 1 1 6.88 3.74zm4.5-6.1c-.25-.12-1.46-.72-1.69-.8-.23-.09-.39-.12-.56.12-.16.25-.64.8-.78.97-.15.16-.29.18-.54.06-.25-.13-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.15-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.15.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.35-.77-1.85-.2-.48-.4-.42-.56-.42h-.47c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07s.88 2.4 1 2.57c.12.16 1.74 2.65 4.2 3.72.59.25 1.05.4 1.4.52.59.19 1.13.16 1.55.1.47-.07 1.46-.6 1.66-1.18.2-.58.2-1.07.14-1.18-.06-.1-.22-.16-.47-.28z" />
    </svg>
  )
}
