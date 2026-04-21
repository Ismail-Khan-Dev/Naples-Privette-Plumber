import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const serviceLinks = [
  'Emergency Plumbing',
  'Drain Cleaning',
  'Water Heater Services',
  'Leak Detection',
  'Faucet & Fixture',
  'Shower & Valve',
  'Pipe Repair',
  'Commercial Plumbing',
]

const companyLinks = [
  'About Privette',
  'Our Team',
  'Service Area',
  'Reviews',
  'Contact Us',
  'Privacy Policy',
]

const Footer = () => {
  const footerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (footerRef.current) {
        gsap.fromTo(
          footerRef.current.querySelectorAll('.footer-col'),
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: footerRef.current,
              start: 'top 90%',
            },
          }
        )
      }
    })
    return () => ctx.revert()
  }, [])

  return (
    <footer ref={footerRef} className="bg-brand-navy pt-20 pb-10">
      <div className="container-main">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="footer-col">
            <span className="block font-body font-bold text-[20px] text-white tracking-[0.15em] mb-4">
              PRIVETTE
            </span>
            <p className="font-body text-brand-silver italic mb-2">
              "Don't Fret, Call Privette!"
            </p>
            <p className="font-body text-sm text-brand-silver mb-4">
              Naples' trusted licensed plumber
            </p>
            <p className="mono-text text-brand-silver">
              Licensed Plumber · Collier County, FL
            </p>
          </div>

          {/* Services */}
          <div className="footer-col">
            <h3 className="font-body text-lg font-semibold text-white mb-5">Services</h3>
            <ul className="space-y-2.5">
              {serviceLinks.map((link) => (
                <li key={link}>
                  <span className="font-body text-[15px] text-brand-silver hover:text-white transition-colors cursor-default">
                    {link}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div className="footer-col">
            <h3 className="font-body text-lg font-semibold text-white mb-5">Company</h3>
            <ul className="space-y-2.5">
              {companyLinks.map((link) => (
                <li key={link}>
                  <span className="font-body text-[15px] text-brand-silver hover:text-white transition-colors cursor-default">
                    {link}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="footer-col">
            <h3 className="font-body text-lg font-semibold text-white mb-5">Contact</h3>
            <div className="space-y-2">
              <a
                href="tel:+12395965533"
                className="font-body text-[17px] font-semibold text-brand-purple hover:underline block"
              >
                (239) 596-5533
              </a>
              <a
                href="mailto:info@privetteplumbing.com"
                className="font-body text-[15px] text-brand-silver hover:text-white transition-colors block"
              >
                info@privetteplumbing.com
              </a>
              <p className="font-body text-[15px] text-brand-silver">
                3808 Exchange Ave, Naples, FL 34104
              </p>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-4 mt-6">
              <span className="text-brand-silver hover:text-white transition-colors cursor-default">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </span>
              <span className="text-brand-silver hover:text-white transition-colors cursor-default">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z" />
                </svg>
              </span>
              <span className="text-brand-silver hover:text-white transition-colors cursor-default">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="mono-text text-brand-silver">
            © 2025 Privette Plumbing, Inc. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <span className="mono-text text-brand-silver hover:text-white transition-colors cursor-default">
              Privacy Policy
            </span>
            <span className="mono-text text-brand-silver hover:text-white transition-colors cursor-default">
              Terms of Service
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
