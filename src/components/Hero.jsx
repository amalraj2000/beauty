import { ArrowDown } from 'lucide-react'
import { IMAGES, SITE } from '../data/siteData'
import { Button } from './ui'

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden bg-cocoa">
      <img
        src={IMAGES.hero}
        alt="Close-up of a professional makeup application"
        className="absolute inset-0 h-full w-full object-cover object-[70%_30%]"
        fetchPriority="high"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-cocoa/90 via-cocoa/60 to-cocoa/10" />
      <div className="absolute inset-0 bg-gradient-to-t from-cocoa/50 via-transparent to-transparent" />

      <div className="relative mx-auto w-full max-w-7xl px-5 pb-20 pt-32 lg:px-8">
        <div className="max-w-2xl">
          <span className="fade-up inline-flex items-center gap-2 rounded-full border border-rose-light/60 bg-white/10 px-5 py-2 text-xs uppercase tracking-[0.25em] text-blush backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-rose-light" />
            {SITE.tagline}
          </span>
          <h1 className="fade-up mt-7 text-5xl font-semibold text-white sm:text-6xl lg:text-8xl" style={{ animationDelay: '150ms' }}>
            Reveal Your <span className="block italic rose-gold-text">Natural Beauty</span>
          </h1>
          <p className="fade-up mt-6 max-w-xl text-lg font-light leading-relaxed text-blush sm:text-xl" style={{ animationDelay: '300ms' }}>
            Your Beauty, Our Passion — Experience the Perfect Blend of Elegance and Care.
          </p>
          <div className="fade-up mt-10 flex flex-col gap-4 sm:flex-row" style={{ animationDelay: '450ms' }}>
            <Button href="#contact">Book an Appointment</Button>
            <Button href="#services" variant="light">Explore Our Services</Button>
          </div>
        </div>
      </div>

      <a href="#about" aria-label="Scroll to About" className="animate-float absolute bottom-8 left-1/2 -translate-x-1/2 text-white/80">
        <ArrowDown className="h-6 w-6" />
      </a>
    </section>
  )
}
