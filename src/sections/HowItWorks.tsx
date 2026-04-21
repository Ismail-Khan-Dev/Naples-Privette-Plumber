import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const steps = [
  {
    number: '01',
    title: 'Call or Book Online',
    description: 'Call (239) 596-5533 or fill our quick form — 24 hours a day. We confirm your appointment within minutes, not hours.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
      </svg>
    ),
  },
  {
    number: '02',
    title: 'We Arrive on Time',
    description: 'Our uniformed plumber arrives in your service window. Expect a courtesy call 30 minutes before we get there.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    number: '03',
    title: 'Upfront Quote — No Surprises',
    description: 'We diagnose the problem and give you a flat-rate price before touching anything. You approve before we begin.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75H15m-3.75 3h1.5M9 15h.75M12 9h.75m-1.5 3h.75m-3.75 0h3.75m-1.5-3h1.5m-7.5 3h7.5m-6.75 3h6.75M9 12V9m3 3v.75m0-3.75h.75m-3 3.75H9m1.5-3v3m3-3.75v3" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    number: '04',
    title: 'Fixed, Guaranteed, Clean',
    description: 'We fix it right, clean up completely, and leave you with a written guarantee. Then we follow up.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
  },
]

const HowItWorks = () => {
  const sectionRef = useRef<HTMLDivElement>(null)
  const headerRef = useRef<HTMLDivElement>(null)
  const stepsRef = useRef<HTMLDivElement>(null)
  const lineRef = useRef<HTMLDivElement>(null)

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

      // Steps animation
      if (stepsRef.current) {
        gsap.fromTo(
          stepsRef.current.querySelectorAll('.step-item'),
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.2,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: stepsRef.current,
              start: 'top 80%',
            },
          }
        )
      }

      // Progress line animation
      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 1.5,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: stepsRef.current,
              start: 'top 70%',
            },
          }
        )
      }
    })

    return () => ctx.revert()
  }, [])

  const scrollToBooking = () => {
    document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section ref={sectionRef} className="section-padding bg-white">
      <div className="container-main">
        {/* Header */}
        <div ref={headerRef} className="text-center mb-16 md:mb-20">
          <span className="label-text text-brand-purple block mb-4">OUR PROCESS</span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-brand-navy mb-4">
            Getting Fixed Has Never Been This Simple
          </h2>
          <p className="font-body text-lg text-brand-silver max-w-xl mx-auto">
            Four steps from your call to a working pipe — and a clean floor.
          </p>
        </div>

        {/* Steps Timeline */}
        <div ref={stepsRef} className="relative">
          {/* Connecting line (desktop) */}
          <div className="hidden md:block absolute top-8 left-[12.5%] right-[12.5%] h-0.5 bg-brand-light-gray">
            <div
              ref={lineRef}
              className="h-full bg-brand-purple origin-left"
              style={{ transform: 'scaleX(0)' }}
            />
          </div>

          {/* Steps Grid */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-6">
            {steps.map((step, index) => (
              <div key={index} className="step-item text-center relative">
                {/* Icon above circle */}
                <div className="text-brand-purple mb-4 flex justify-center">
                  {step.icon}
                </div>

                {/* Circle with number */}
                <div className="relative inline-flex items-center justify-center w-16 h-16 rounded-full border-2 border-brand-purple bg-brand-purple text-white font-mono text-lg font-semibold mb-6">
                  {step.number}
                </div>

                {/* Content */}
                <h3 className="font-body text-xl font-semibold text-brand-navy mb-3">
                  {step.title}
                </h3>
                <p className="font-body text-[15px] text-brand-silver leading-relaxed max-w-[260px] mx-auto">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <button
            onClick={scrollToBooking}
            className="btn-primary text-base px-8 py-4"
          >
            Book Your Appointment
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  )
}

export default HowItWorks
