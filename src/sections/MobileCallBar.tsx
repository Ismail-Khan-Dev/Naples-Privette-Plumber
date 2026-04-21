import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const MobileCallBar = () => {
  const [visible, setVisible] = useState(false)
  const barRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Show after 1 second delay
    const timer = setTimeout(() => {
      if (window.innerWidth <= 768) {
        setVisible(true)
      }
    }, 1000)

    // Hide when footer enters viewport
    ScrollTrigger.create({
      trigger: 'footer',
      start: 'top bottom',
      onEnter: () => setVisible(false),
      onLeaveBack: () => {
        if (window.innerWidth <= 768) setVisible(true)
      },
    })

    // Handle resize
    const handleResize = () => {
      if (window.innerWidth > 768) {
        setVisible(false)
      }
    }
    window.addEventListener('resize', handleResize)

    return () => {
      clearTimeout(timer)
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  return (
    <div
      ref={barRef}
      className={`fixed bottom-0 left-0 right-0 h-16 bg-brand-purple z-[100] flex items-center justify-center transition-transform duration-400 lg:hidden ${
        visible ? 'translate-y-0' : 'translate-y-full'
      }`}
    >
      <a
        href="tel:+12395965533"
        className="flex items-center gap-3 text-white font-body text-lg font-semibold"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
        (239) 596-5533
      </a>
    </div>
  )
}

export default MobileCallBar
