import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const items = [
  '★ 4.3 Google Rating',
  'Licensed Plumber — Collier County',
  'Open 24 Hours',
  'Serving Naples, FL',
  'Honest Pricing — No Surprise Bills',
  'Background-Checked Technicians',
  '43 Verified Google Reviews',
  "Don't Fret, Call Privette!",
  'Professional & Conscientious',
  'Responsive Scheduling',
]

const TrustBar = () => {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        sectionRef.current,
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.5,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 90%',
          },
        }
      )
    })
    return () => ctx.revert()
  }, [])

  const marqueeContent = (
    <>
      {items.map((item, i) => (
        <span key={i} className="flex items-center whitespace-nowrap">
          <span className="mono-text text-brand-navy/80">{item}</span>
          <span className="mx-6 w-1.5 h-1.5 rounded-full bg-brand-purple flex-shrink-0" />
        </span>
      ))}
    </>
  )

  return (
    <div
      ref={sectionRef}
      className="w-full h-16 bg-brand-light-gray border-y border-brand-purple/10 overflow-hidden flex items-center"
    >
      <div className="animate-marquee flex items-center hover:[animation-play-state:paused]">
        {marqueeContent}
        {marqueeContent}
      </div>
    </div>
  )
}

export default TrustBar
