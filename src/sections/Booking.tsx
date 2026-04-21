import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const Booking = () => {
  const sectionRef = useRef<HTMLDivElement>(null)
  const formRef = useRef<HTMLDivElement>(null)
  const contactRef = useRef<HTMLDivElement>(null)

  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: '',
    urgency: '',
    description: '',
  })

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (formRef.current) {
        gsap.fromTo(
          formRef.current,
          { opacity: 0, y: 30, x: -20 },
          {
            opacity: 1,
            y: 0,
            x: 0,
            duration: 0.7,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: formRef.current,
              start: 'top 80%',
            },
          }
        )
      }

      if (contactRef.current) {
        gsap.fromTo(
          contactRef.current.querySelectorAll('.contact-card'),
          { opacity: 0, y: 30, x: 20 },
          {
            opacity: 1,
            y: 0,
            x: 0,
            duration: 0.7,
            stagger: 0.15,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: contactRef.current,
              start: 'top 80%',
            },
          }
        )
      }
    })

    return () => ctx.revert()
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setFormState('submitting')

    // Simulate form submission
    setTimeout(() => {
      setFormState('success')
    }, 1500)
  }

  const urgencyOptions = ['Emergency — ASAP', 'Today', 'This Week']

  return (
    <section id="booking" ref={sectionRef} className="section-padding bg-brand-light-gray">
      <div className="container-main">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-brand-navy mb-4">
            Ready? Let's Fix It.
          </h2>
          <p className="font-body text-lg text-brand-silver max-w-xl mx-auto">
            Book online, call us directly, or chat now. We're available 24 hours a day, 7 days a week.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Form */}
          <div ref={formRef} className="w-full lg:w-[55%]">
            <div className="bg-white rounded-xl p-8 md:p-10 shadow-form">
              {formState === 'success' ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-brand-green/10 rounded-full flex items-center justify-center mx-auto mb-6">
                    <svg className="w-8 h-8 text-brand-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="font-body text-2xl font-semibold text-brand-navy mb-3">Request Sent!</h3>
                  <p className="font-body text-brand-silver mb-6">
                    We'll call you within 15 minutes. For emergencies, call{' '}
                    <a href="tel:+12395965533" className="text-brand-purple font-semibold">(239) 596-5533</a> now.
                  </p>
                  <button
                    onClick={() => setFormState('idle')}
                    className="btn-primary"
                  >
                    Send Another Request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Name */}
                  <div>
                    <label className="label-text text-brand-navy block mb-1.5">Your Name</label>
                    <input
                      type="text"
                      required
                      placeholder="Full name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full h-12 px-4 border border-brand-light-gray rounded font-body text-brand-navy placeholder:text-brand-silver/60 focus:border-brand-purple focus:ring-2 focus:ring-brand-purple/10 outline-none transition-all"
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="label-text text-brand-navy block mb-1.5">Phone Number</label>
                    <input
                      type="tel"
                      required
                      placeholder="(239) 555-0000"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full h-12 px-4 border border-brand-light-gray rounded font-body text-brand-navy placeholder:text-brand-silver/60 focus:border-brand-purple focus:ring-2 focus:ring-brand-purple/10 outline-none transition-all"
                    />
                  </div>

                  {/* Service */}
                  <div>
                    <label className="label-text text-brand-navy block mb-1.5">Service Needed</label>
                    <select
                      required
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full h-12 px-4 border border-brand-light-gray rounded font-body text-brand-navy focus:border-brand-purple focus:ring-2 focus:ring-brand-purple/10 outline-none transition-all bg-white"
                    >
                      <option value="" disabled>Select a service...</option>
                      <option value="emergency">Emergency Plumbing</option>
                      <option value="drain">Drain Cleaning</option>
                      <option value="water-heater">Water Heater</option>
                      <option value="faucet">Faucet / Fixture</option>
                      <option value="pipe">Pipe Repair</option>
                      <option value="shower">Shower / Valve</option>
                      <option value="commercial">Commercial</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  {/* Urgency */}
                  <div>
                    <label className="label-text text-brand-navy block mb-1.5">How urgent is this?</label>
                    <div className="flex flex-wrap gap-3">
                      {urgencyOptions.map((option) => (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setFormData({ ...formData, urgency: option })}
                          className={`px-5 py-2.5 rounded-full border font-body text-sm transition-all ${
                            formData.urgency === option
                              ? 'border-brand-purple bg-brand-purple/10 text-brand-purple'
                              : 'border-brand-light-gray text-brand-navy hover:border-brand-purple/50'
                          }`}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Description */}
                  <div>
                    <label className="label-text text-brand-navy block mb-1.5">
                      Brief Description <span className="text-brand-silver">(optional)</span>
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Tell us about the problem..."
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      className="w-full px-4 py-3 border border-brand-light-gray rounded font-body text-brand-navy placeholder:text-brand-silver/60 focus:border-brand-purple focus:ring-2 focus:ring-brand-purple/10 outline-none transition-all resize-y"
                    />
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={formState === 'submitting'}
                    className="w-full h-14 bg-brand-purple hover:bg-brand-purple-light text-white font-body font-semibold text-base rounded transition-all duration-200 disabled:opacity-70 flex items-center justify-center gap-2"
                  >
                    {formState === 'submitting' ? (
                      <>
                        <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        Sending...
                      </>
                    ) : (
                      <>
                        Send My Request
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                      </>
                    )}
                  </button>

                  <p className="mono-text text-brand-silver text-center">
                    We respond within 15 minutes during business hours. For emergencies: call{' '}
                    <a href="tel:+12395965533" className="text-brand-purple">(239) 596-5533</a> immediately.
                  </p>
                </form>
              )}
            </div>
          </div>

          {/* Contact Info */}
          <div ref={contactRef} className="w-full lg:w-[45%] space-y-6">
            {/* Phone Card */}
            <div className="contact-card bg-white border-2 border-brand-purple rounded-xl p-8 hover:bg-brand-purple/[0.03] transition-colors">
              <svg className="w-8 h-8 text-brand-purple mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
              </svg>
              <a
                href="tel:+12395965533"
                className="font-body text-2xl md:text-3xl font-bold text-brand-navy block mb-2 hover:text-brand-purple transition-colors"
              >
                (239) 596-5533
              </a>
              <p className="font-body text-brand-silver">
                Emergency? Call right now — answered 24/7
              </p>
            </div>

            {/* Hours Card */}
            <div className="contact-card bg-white border border-brand-light-gray rounded-lg p-6">
              <svg className="w-6 h-6 text-brand-silver mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <h3 className="font-body text-lg font-semibold text-brand-navy mb-3">Hours</h3>
              <div className="space-y-1 font-body text-[15px] text-brand-silver">
                <p>Mon–Fri: 7:00 AM – 9:00 PM</p>
                <p>Saturday: 8:00 AM – 6:00 PM</p>
                <p>Sunday: 8:00 AM – 5:00 PM</p>
              </div>
              <p className="label-text text-brand-green mt-3">Emergency Line: 24/7 Always Open</p>
            </div>

            {/* Location Card */}
            <div className="contact-card bg-white border border-brand-light-gray rounded-lg p-6">
              <svg className="w-6 h-6 text-brand-silver mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
              </svg>
              <h3 className="font-body text-lg font-semibold text-brand-navy mb-2">Service Area</h3>
              <p className="font-body text-[15px] font-semibold text-brand-navy mb-3">
                3808 Exchange Ave, Naples, FL 34104
              </p>
              <div className="rounded overflow-hidden mb-3">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3571.5!2d-81.7611!3d26.1588!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjbCsDA5JzMxLjciTiA4McKwNDUnNDAuMCJX!5e0!3m2!1sen!2sus!4v1"
                  width="100%"
                  height="200"
                  style={{ border: 0, borderRadius: '4px' }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Privette Plumbing Location"
                />
              </div>
              <p className="label-text text-brand-silver">Serving all of Collier County, FL</p>
            </div>

            {/* Chat CTA */}
            <a
              href="#"
              onClick={(e) => { e.preventDefault(); alert('Live chat coming soon!') }}
              className="label-text text-brand-purple hover:underline underline-offset-4 inline-flex items-center gap-2"
            >
              Chat with us now →
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Booking
