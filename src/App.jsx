import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Bridal from './components/Bridal'
import Gallery from './components/Gallery'
import Why from './components/Why'
import Testimonials from './components/Testimonials'
import FAQ from './components/FAQ'
import Contact from './components/Contact'
import Footer from './components/Footer'
import NotFound from './components/NotFound'
import { TipPost, TipsList } from './components/Tips'
import { FloatingActions, Marquee, ScrollProgress } from './components/Extras'
import { TIPS } from './data/tips'

function Home() {
  const [service, setService] = useState('')

  const book = (name) => {
    setService(name)
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-white focus:px-4 focus:py-2">
        Skip to content
      </a>
      <ScrollProgress />
      <Navbar />
      <main id="main">
        <Hero />
        <Marquee />
        <About />
        <Services onBook={book} />
        <Bridal />
        <Gallery />
        <Why />
        <Testimonials />
        <FAQ />
        <Contact selectedService={service} />
      </main>
      <Footer />
      <FloatingActions />
    </>
  )
}

export default function App() {
  // Tiny path router: / (home), /tips, /tips/:slug — anything else is the 404 page.
  const path = window.location.pathname.replace(/\/+$/, '')
  if (path === '' || path === '/index.html') return <Home />
  if (path === '/tips') return <TipsList />
  const m = path.match(/^\/tips\/([\w-]+)$/)
  const post = m && TIPS.find((p) => p.slug === m[1])
  if (post) return <TipPost post={post} />
  return <NotFound />
}
