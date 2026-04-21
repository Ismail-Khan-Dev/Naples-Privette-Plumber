import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const Hero = () => {
  const sectionRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const headlineRef = useRef<HTMLHeadingElement>(null)
  const subRef = useRef<HTMLParagraphElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)
  const trustRef = useRef<HTMLParagraphElement>(null)
  const eyebrowRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    const ctx = gsap.context(() => {
      // Eyebrow fade in
      gsap.to(eyebrowRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.6,
        delay: 0.3,
        ease: 'power2.out',
      })

      // Headline character reveal
      if (headlineRef.current) {
        const chars = headlineRef.current.querySelectorAll('.char')
        gsap.to(chars, {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.04,
          delay: 0.5,
          ease: 'power2.out',
        })
      }

      // Subheadline
      gsap.to(subRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.6,
        delay: 1.0,
        ease: 'power2.out',
      })

      // CTAs
      gsap.to(ctaRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.6,
        delay: 1.3,
        ease: 'power2.out',
      })

      // Trust line
      gsap.to(trustRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.6,
        delay: 1.6,
        ease: 'power2.out',
      })
    })

    return () => ctx.revert()
  }, [])

  const splitText = (text: string) => {
    return text.split('').map((char, i) => (
      <span
        key={i}
        className="char inline-block opacity-0 translate-y-5"
        style={{ whiteSpace: char === ' ' ? 'pre' : undefined }}
      >
        {char}
      </span>
    ))
  }

  const scrollToBooking = () => {
    document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #2E1065 0%, #5B21A8 40%, #7C3AED 100%)',
      }}
    >
      {/* Subtle pattern overlay */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
      }} />

      {/* Radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full opacity-20"
        style={{ background: 'radial-gradient(circle, rgba(245,158,11,0.3) 0%, transparent 70%)' }}
      />

      <div ref={contentRef} className="relative z-10 text-center container-main max-w-4xl mx-auto pt-20">
        {/* Emergency badge */}
        <span
          ref={eyebrowRef}
          className="inline-block opacity-0 translate-y-4 bg-brand-gold/20 border border-brand-gold/40 text-brand-gold label-text px-4 py-2 rounded-full mb-8 animate-pulse-glow"
        >
          ⚡ 24 HOURS · 7 DAYS · EMERGENCY SERVICE AVAILABLE
        </span>

        {/* Headline */}
        <h1
          ref={headlineRef}
          className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-[80px] font-bold text-white leading-[1.05] tracking-[-0.02em] mb-6"
        >
          <span className="block">{splitText("Don't Fret,")}</span>
          <span className="block mt-2">{splitText("Call Privette!")}</span>
        </h1>

        {/* Subheadline */}
        <p
          ref={subRef}
          className="opacity-0 translate-y-4 font-body text-lg md:text-xl text-white/80 max-w-xl mx-auto mb-8 leading-relaxed"
        >
          Naples' most trusted plumbers — licensed, insured, and available
          24 hours a day. Honest pricing. Clean work. Guaranteed.
        </p>

        {/* Trust signals */}
        <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6 mb-10 text-white/70 font-body text-sm">
          <span className="flex items-center gap-2">
            <svg className="w-4 h-4 text-brand-green" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
            Licensed & Insured
          </span>
          <span className="flex items-center gap-2">
            <svg className="w-4 h-4 text-brand-green" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
            Flat-Rate Pricing
          </span>
          <span className="flex items-center gap-2">
            <svg className="w-4 h-4 text-brand-green" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
            24/7 Available
          </span>
        </div>

        {/* CTA Buttons */}
        <div ref={ctaRef} className="opacity-0 translate-y-4 flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
          <button
            onClick={scrollToBooking}
            className="btn-primary text-base px-8 py-4"
          >
            Book a Plumber
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
          <a
            href="tel:+12395965533"
            className="btn-secondary text-base px-8 py-4 flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            Call (239) 596-5533
          </a>
        </div>

        {/* Social proof */}
        <p
          ref={trustRef}
          className="opacity-0 translate-y-4 mono-text text-white/60"
        >
          <span className="text-brand-gold">★★★★</span><span className="text-brand-gold/60">★</span>{' '}
          Rated 4.3/5 by 43 Naples homeowners on Google
        </p>
      </div>

      {/* Bottom gradient fade to next section */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent" />
    </section>
  )
}

export default Hero
