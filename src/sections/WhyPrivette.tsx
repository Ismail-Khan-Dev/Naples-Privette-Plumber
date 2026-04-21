import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const differentiators = [
  {
    title: 'Honest Pricing — Every Time',
    description: 'Our customers mention it in 4 separate reviews. The quote you get is the price you pay. Zero hidden charges.',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: 'Licensed & Fully Insured',
    description: 'Fully licensed and insured in the state of Florida. Your home is protected from the moment we arrive.',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
  },
  {
    title: 'Open 24 Hours — No Exception',
    description: 'Burst pipe at 2AM in Naples? Call (239) 596-5533. We answer. We show up. We fix it.',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: 'Conscientious, Neat Technicians',
    description: 'Our team respects your home. Uniforms, clean tools, and a job site cleaner when we leave than when we arrived.',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456z" />
      </svg>
    ),
  },
  {
    title: 'Responsive Scheduling',
    description: 'Quick to book, quick to arrive. We know your time matters and we treat your schedule accordingly.',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
      </svg>
    ),
  },
  {
    title: 'Repeat Customers Say It All',
    description: '"We\'ve used Privette Plumbing several times — they\'re always courteous, professional, and thorough." — James B., Naples',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
      </svg>
    ),
  },
]

const stats = [
  { value: 43, suffix: '+', label: 'Google Reviews' },
  { value: 4.3, suffix: '★', label: 'Avg. Rating', decimal: true },
  { value: 24, suffix: '/7', label: 'Hours Available' },
  { value: 100, suffix: '%', label: 'Satisfaction Goal' },
]

const WhyPrivette = () => {
  const sectionRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const statsRef = useRef<HTMLDivElement>(null)
  const [animatedStats, setAnimatedStats] = useState<number[]>(stats.map(() => 0))

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Content blocks animation
      if (contentRef.current) {
        gsap.fromTo(
          contentRef.current.querySelectorAll('.diff-block'),
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: contentRef.current,
              start: 'top 80%',
            },
          }
        )
      }

      // Stats counter animation
      ScrollTrigger.create({
        trigger: statsRef.current,
        start: 'top 80%',
        onEnter: () => {
          stats.forEach((stat, index) => {
            const obj = { val: 0 }
            gsap.to(obj, {
              val: stat.value,
              duration: 1.2,
              ease: 'power2.out',
              onUpdate: () => {
                setAnimatedStats(prev => {
                  const next = [...prev]
                  next[index] = stat.decimal ? Math.round(obj.val * 10) / 10 : Math.round(obj.val)
                  return next
                })
              },
            })
          })
        },
        once: true,
      })
    })

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="why-privette"
      ref={sectionRef}
      className="section-padding"
      style={{ background: 'linear-gradient(135deg, #2E1065 0%, #4C1D95 50%, #5B21A8 100%)' }}
    >
      <div className="container-main">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-start">
          {/* Left - Image */}
          <div className="w-full lg:w-1/2 relative">
            <div className="relative rounded-lg overflow-hidden">
              <img
                src="/images/plumber-work.jpg"
                alt="Privette plumber at work"
                className="w-full h-auto object-cover rounded-lg"
                style={{ aspectRatio: '4/5' }}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-brand-purple-dark/60 via-transparent to-transparent" />
            </div>
          </div>

          {/* Right - Content */}
          <div ref={contentRef} className="w-full lg:w-1/2">
            <span className="label-text text-brand-gold block mb-4">WHY PRIVETTE</span>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 leading-tight">
              The Naples Plumber That People Actually Recommend
            </h2>
            <p className="font-body text-lg text-brand-silver mb-10">
              43 Google reviews. Consistent themes: honest, professional, fair, and done right. Here's what that means in practice.
            </p>

            {/* Differentiators */}
            <div className="space-y-6 mb-12">
              {differentiators.map((item, index) => (
                <div key={index} className="diff-block flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-[#7C3AED] flex items-center justify-center text-white flex-shrink-0 mt-0.5">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="font-body text-lg font-semibold text-white mb-1">
                      {item.title}
                    </h3>
                    <p className="font-body text-[15px] text-brand-silver leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Stats */}
            <div ref={statsRef} className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8 border-t border-white/10">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="font-display text-4xl md:text-5xl font-bold text-white mb-1">
                    {animatedStats[index]}{stat.suffix}
                  </div>
                  <div className="mono-text text-brand-silver">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default WhyPrivette
