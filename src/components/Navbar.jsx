import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { SITE } from '../data/siteData'
import { Button } from './ui'

const LINKS = [
  ['Home', '#home'],
  ['About', '#about'],
  ['Services', '#services'],
  ['Gallery', '#gallery'],
  ['Contact', '#contact'],
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const solid = scrolled || open

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        solid ? 'bg-cream/95 shadow-sm shadow-rose/10 backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 py-4 lg:px-8" aria-label="Main">
        <a href="#home" className="flex items-center gap-2" aria-label={`${SITE.name} — home`}>
          <img src="/logo-mark.png" alt="" width="44" height="44" className="h-11 w-11 rounded-full shadow-md ring-2 ring-white/70" />
          <span className={`font-serif text-xl font-semibold leading-none sm:text-2xl ${solid ? 'text-cocoa' : 'text-white'}`}>
            May Flower <span className="hidden sm:inline">Beauty Care</span>
            <span className="sm:hidden">Beauty</span>
          </span>
        </a>

        <ul className="hidden items-center gap-8 lg:flex">
          {LINKS.map(([label, href]) => (
            <li key={href}>
              <a
                href={href}
                className={`group relative text-sm tracking-wide transition-colors ${
                  solid ? 'text-cocoa hover:text-rose' : 'text-white/90 hover:text-white'
                }`}
              >
                {label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-rose transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <Button href="#contact" className="hidden !px-5 !py-2.5 sm:inline-flex">Book Appointment</Button>
          <button
            className={`rounded-full p-2 lg:hidden ${solid ? 'text-cocoa' : 'text-white'}`}
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        className={`grid overflow-hidden transition-all duration-500 lg:hidden ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
      >
        <div className="min-h-0">
          <ul className="space-y-1 px-5 pb-6">
            {LINKS.map(([label, href]) => (
              <li key={href}>
                <a
                  href={href}
                  onClick={() => setOpen(false)}
                  tabIndex={open ? 0 : -1}
                  className="block border-b border-blush-deep py-3 font-serif text-2xl text-cocoa hover:text-rose"
                >
                  {label}
                </a>
              </li>
            ))}
            <li className="pt-4">
              <Button href="#contact" onClick={() => setOpen(false)} tabIndex={open ? 0 : -1} className="w-full">
                Book Appointment
              </Button>
            </li>
          </ul>
        </div>
      </div>
    </header>
  )
}
