import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const services = [
  {
    title: 'Emergency Plumbing',
    description: 'Any hour, any day — we answer and we show up. Emergency response for Naples & Collier County.',
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    emergency: true,
  },
  {
    title: 'Drain Cleaning & Unclogging',
    description: 'Clogged drains cleared fast with professional-grade hydro jetting and snake equipment.',
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 12c0-1.232-.046-2.453-.138-3.662a4.006 4.006 0 00-3.7-3.7 48.678 48.678 0 00-7.324 0 4.006 4.006 0 00-3.7 3.7c-.017.22-.032.441-.046.662M19.5 12l3-3m-3 3l-3-3m-12 3c0 1.232.046 2.453.138 3.662a4.006 4.006 0 003.7 3.7 48.656 48.656 0 007.324 0 4.006 4.006 0 003.7-3.7c.017-.22.032-.441.046-.662M4.5 12l3 3m-3-3l-3 3" />
      </svg>
    ),
  },
  {
    title: 'Water Heater Services',
    description: 'Installation, repair, and replacement of all water heater makes and models — same-day available.',
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.362 5.214A8.252 8.252 0 0112 21 8.25 8.25 0 016.038 7.048 8.287 8.287 0 009 9.6a8.983 8.983 0 013.361-6.867 8.21 8.21 0 003 2.48z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 18a3.75 3.75 0 00.495-7.467 5.99 5.99 0 00-1.925 3.546 5.974 5.974 0 01-2.133-1A3.75 3.75 0 0012 18z" />
      </svg>
    ),
  },
  {
    title: 'Leak Detection & Repair',
    description: 'Stop small leaks before they become big bills. Precision detection, clean repair, no guesswork.',
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 2.25a.75.75 0 01.75.75v2.25a.75.75 0 01-1.5 0V3a.75.75 0 01.75-.75zM7.5 12a.75.75 0 01-.75.75H3a.75.75 0 010-1.5h3.75a.75.75 0 01.75.75z" />
      </svg>
    ),
  },
  {
    title: 'Faucet & Fixture Installation',
    description: 'Gerald installed 3 faucets — spotless, neat, done right. Our customers say it best.',
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 2.25c-3.5 0-6.5 2-8 5 1.5-1 3.5-1.5 5.5-1 0 2 1 4 2.5 5.5v2c-2.5.5-4.5 2-5.5 4h12c-1-2-3-3.5-5.5-4v-2c1.5-1.5 2.5-3.5 2.5-5.5 2-.5 4 0 5.5 1-1.5-3-4.5-5-8-5z" />
      </svg>
    ),
  },
  {
    title: 'Shower & Valve Repair',
    description: 'Shower valve replacement and all bathroom plumbing — handled with a conscientious approach every time.',
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
      </svg>
    ),
  },
  {
    title: 'Pipe Repair & Replacement',
    description: 'Old, burst, or corroded pipes repaired and replaced with full warranty. No shortcuts.',
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12a2.25 2.25 0 100-4.5 2.25 2.25 0 000 4.5z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 12a2.25 2.25 0 100-4.5 2.25 2.25 0 000 4.5z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 12a2.25 2.25 0 100-4.5 2.25 2.25 0 000 4.5z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 12h4.5m3 0h4.5" />
      </svg>
    ),
  },
  {
    title: 'Commercial Plumbing',
    description: 'Restaurant, office, and commercial property plumbing for Naples and surrounding Collier County businesses.',
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h6v1.5H9V6.75zM9 10.5h6v1.5H9v-1.5z" />
      </svg>
    ),
  },
]

const Services = () => {
  const sectionRef = useRef<HTMLDivElement>(null)
  const headerRef = useRef<HTMLDivElement>(null)
  const cardsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header animation
      if (headerRef.current) {
        gsap.fromTo(
          headerRef.current.children,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: headerRef.current,
              start: 'top 80%',
            },
          }
        )
      }

      // Cards animation
      if (cardsRef.current) {
        gsap.fromTo(
          cardsRef.current.children,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.08,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: cardsRef.current,
              start: 'top 85%',
            },
          }
        )
      }
    })

    return () => ctx.revert()
  }, [])

  return (
    <section id="services" ref={sectionRef} className="section-padding bg-white">
      <div className="container-main">
        {/* Header */}
        <div ref={headerRef} className="text-center mb-16">
          <span className="label-text text-brand-purple block mb-4">WHAT WE DO</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-brand-navy mb-4">
            Every Plumbing Problem. One Trusted Team.
          </h2>
          <p className="font-body text-lg text-brand-silver max-w-xl mx-auto">
            From leaky faucets to full pipe replacement — Privette does it right the first time, every time.
          </p>
        </div>

        {/* Grid */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {services.map((service, index) => (
            <div
              key={index}
              className="group relative bg-white border border-brand-light-gray rounded-lg p-8 transition-all duration-300 hover:-translate-y-2 hover:shadow-card hover:border-l-[3px] hover:border-l-brand-purple"
            >
              {service.emergency && (
                <span className="absolute top-4 right-4 bg-brand-gold text-white label-text px-3 py-1 rounded">
                  24/7 EMERGENCY
                </span>
              )}
              <div className="text-brand-purple mb-5 group-hover:opacity-85 transition-opacity">
                {service.icon}
              </div>
              <h3 className="font-body text-xl font-semibold text-brand-navy mb-3">
                {service.title}
              </h3>
              <p className="font-body text-[15px] text-brand-silver leading-relaxed mb-4">
                {service.description}
              </p>
              <span className="label-text text-brand-purple group-hover:underline underline-offset-4">
                Learn More →
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services
