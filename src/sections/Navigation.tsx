import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const Navigation = () => {
  const navRef = useRef<HTMLElement>(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 150)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollTo = (id: string) => {
    setMobileOpen(false)
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const navLinks = [
    { label: 'Services', id: 'services' },
    { label: 'Reviews', id: 'reviews' },
    { label: 'Areas', id: 'booking' },
    { label: 'About', id: 'why-privette' },
  ]

  return (
    <>
      <nav
        ref={navRef}
        className={`fixed top-0 left-0 w-full h-[72px] md:h-[72px] z-[100] transition-all duration-500 ${
          scrolled
            ? 'bg-brand-purple-dark shadow-nav'
            : 'bg-transparent'
        }`}
      >
        <div className="container-main h-full flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2 transition-transform duration-300 hover:scale-[0.98]"
          >
            <span className={`font-body font-bold text-[20px] text-white tracking-[0.15em] origin-left transition-transform duration-300 ${scrolled ? 'scale-90' : 'scale-100'}`}>
              PRIVETTE
            </span>
          </button>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className="text-white/85 hover:text-white font-body text-sm font-medium transition-all duration-200 hover:underline underline-offset-4"
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <span className="bg-brand-gold text-white label-text px-2.5 py-1 rounded-full">
              24/7
            </span>
            <button
              onClick={() => scrollTo('booking')}
              className="bg-brand-purple hover:bg-brand-purple-light text-white font-body text-sm font-medium px-6 py-2.5 rounded transition-all duration-200 hover:scale-[1.02]"
            >
              Book Now
            </button>
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden flex flex-col gap-1.5 p-2"
            aria-label="Toggle menu"
          >
            <span className={`w-6 h-0.5 bg-white transition-all duration-300 ${mobileOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`w-6 h-0.5 bg-white transition-all duration-300 ${mobileOpen ? 'opacity-0' : ''}`} />
            <span className={`w-6 h-0.5 bg-white transition-all duration-300 ${mobileOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>
      </nav>

      {/* Mobile Overlay */}
      <div
        className={`fixed inset-0 bg-brand-purple-dark z-[99] lg:hidden transition-all duration-300 ${
          mobileOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
      >
        <div className="flex flex-col items-center justify-center h-full gap-8 pt-20">
          {navLinks.map((link, i) => (
            <button
              key={link.id}
              onClick={() => scrollTo(link.id)}
              className="font-display text-4xl md:text-5xl text-white hover:text-brand-gold transition-colors duration-200"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              {link.label}
            </button>
          ))}
          <div className="flex flex-col items-center gap-4 mt-8">
            <span className="bg-brand-gold text-white label-text px-3 py-1.5 rounded-full">
              24/7 EMERGENCY
            </span>
            <a
              href="tel:+12395965533"
              className="text-white font-body text-xl font-medium flex items-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              (239) 596-5533
            </a>
            <button
              onClick={() => scrollTo('booking')}
              className="bg-brand-purple hover:bg-brand-purple-light text-white font-body font-medium px-8 py-3 rounded transition-all duration-200"
            >
              Book Emergency Service
            </button>
          </div>
        </div>
      </div>
    </>
  )
}

export default Navigation
