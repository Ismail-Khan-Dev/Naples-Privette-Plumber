import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const carouselReviews = [
  {
    text: 'I highly recommend Privette Plumbing for their excellent service and prices.',
    attribution: 'Verified Google Review · Naples, FL',
  },
  {
    text: 'Fantastic job replacing a Shower Valve. Very conscientious Plumber.',
    attribution: 'Verified Google Review · Naples, FL',
  },
  {
    text: 'Gerald did a great job putting in 3 new faucets. Very neat worker. Highly recommend.',
    attribution: 'Bill Mangeney · Local Guide · Naples, FL',
  },
  {
    text: 'We needed work done quickly and Privette delivered.',
    attribution: 'Verified Google Review · Naples, FL',
  },
]

const Reviews = () => {
  const sectionRef = useRef<HTMLDivElement>(null)
  const featuredRef = useRef<HTMLDivElement>(null)
  const carouselRef = useRef<HTMLDivElement>(null)
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Featured card
      gsap.fromTo(
        featuredRef.current,
        { opacity: 0, scale: 0.95 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: featuredRef.current,
            start: 'top 80%',
          },
        }
      )

      // Carousel cards
      if (carouselRef.current) {
        gsap.fromTo(
          carouselRef.current.querySelectorAll('.review-card'),
          { opacity: 0, x: 30 },
          {
            opacity: 1,
            x: 0,
            duration: 0.6,
            stagger: 0.15,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: carouselRef.current,
              start: 'top 85%',
            },
          }
        )
      }
    })

    return () => ctx.revert()
  }, [])

  // Auto-advance carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % Math.max(1, carouselReviews.length - 2))
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % Math.max(1, carouselReviews.length - 2))
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + Math.max(1, carouselReviews.length - 2)) % Math.max(1, carouselReviews.length - 2))
  }

  return (
    <section
      id="reviews"
      ref={sectionRef}
      className="section-padding bg-brand-purple"
    >
      <div className="container-main">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="label-text text-brand-gold block mb-4">CUSTOMER REVIEWS</span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            What Naples Homeowners Say About Privette
          </h2>
          <p className="font-body text-lg text-brand-silver">
            43 verified Google reviews. Here's a sample.
          </p>
        </div>

        {/* Featured Review */}
        <div
          ref={featuredRef}
          className="bg-white rounded-xl p-8 md:p-12 mb-12 relative shadow-lg"
        >
          <span className="absolute top-6 left-6 md:top-8 md:left-8 font-display text-6xl md:text-7xl text-brand-purple/10 leading-none">
            ❝
          </span>
          <div className="relative z-10 max-w-3xl mx-auto">
            <p className="font-body text-lg md:text-xl text-brand-navy italic leading-relaxed mb-6">
              "We've used Privette Plumbing several times and they have always been courteous, professional and thorough. Pricing was fair. We will use them again!"
            </p>
            <p className="font-body text-lg font-semibold text-brand-navy mb-1">
              — James Bianchi, Naples, FL
            </p>
            <p className="label-text text-brand-green">★★★★★ Google Verified</p>
          </div>
        </div>

        {/* Carousel */}
        <div className="relative">
          <div className="overflow-hidden">
            <div
              ref={carouselRef}
              className="flex transition-transform duration-500 ease-out gap-6"
              style={{ transform: `translateX(-${currentSlide * (100 / 3 + 2)}%)` }}
            >
              {carouselReviews.map((review, index) => (
                <div
                  key={index}
                  className="review-card bg-white rounded-lg p-8 min-h-[220px] flex-shrink-0 w-full md:w-[calc(33.333%-16px)] transition-all duration-200 hover:-translate-y-1 hover:shadow-lg group"
                >
                  <div className="text-brand-gold text-base mb-4">★★★★★</div>
                  <p className="font-body text-brand-navy italic leading-relaxed mb-4">
                    "{review.text}"
                  </p>
                  <p className="label-text text-brand-silver">{review.attribution}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Carousel Controls */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prevSlide}
              className="w-10 h-10 rounded-full bg-brand-light-gray flex items-center justify-center text-brand-navy hover:bg-white transition-colors"
              aria-label="Previous review"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <div className="flex gap-2">
              {carouselReviews.slice(0, Math.max(1, carouselReviews.length - 2)).map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentSlide(i)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    i === currentSlide ? 'bg-white w-6' : 'bg-brand-light-gray/60'
                  }`}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>
            <button
              onClick={nextSlide}
              className="w-10 h-10 rounded-full bg-brand-light-gray flex items-center justify-center text-brand-navy hover:bg-white transition-colors"
              aria-label="Next review"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        {/* Trust Badges */}
        <div className="flex flex-wrap items-center justify-center gap-4 mt-12">
          <span className="bg-white rounded-full px-6 py-2.5 label-text text-brand-navy">
            Google: 4.3/5 · 43 Reviews
          </span>
          <span className="bg-brand-gold rounded-full px-6 py-2.5 label-text text-white">
            Don't Fret, Call Privette!
          </span>
        </div>
      </div>
    </section>
  )
}

export default Reviews
