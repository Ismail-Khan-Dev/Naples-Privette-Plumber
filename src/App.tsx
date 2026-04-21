import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import Navigation from './sections/Navigation'
import Hero from './sections/Hero'
import TrustBar from './sections/TrustBar'
import Services from './sections/Services'
import WhyPrivette from './sections/WhyPrivette'
import Reviews from './sections/Reviews'
import HowItWorks from './sections/HowItWorks'
import Booking from './sections/Booking'
import Footer from './sections/Footer'
import MobileCallBar from './sections/MobileCallBar'

gsap.registerPlugin(ScrollTrigger)

function App() {
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (!prefersReducedMotion) {
      lenisRef.current = new Lenis({
        lerp: 0.15,
      })

      lenisRef.current.on('scroll', ScrollTrigger.update)

      gsap.ticker.add((time) => {
        lenisRef.current?.raf(time * 1000)
      })

      gsap.ticker.lagSmoothing(0)
    }

    return () => {
      lenisRef.current?.destroy()
      ScrollTrigger.getAll().forEach(st => st.kill())
    }
  }, [])

  return (
    <div className="relative">
      <Navigation />
      <Hero />
      <TrustBar />
      <Services />
      <WhyPrivette />
      <Reviews />
      <HowItWorks />
      <Booking />
      <Footer />
      <MobileCallBar />
    </div>
  )
}

export default App
