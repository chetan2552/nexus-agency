import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const footerLinks = {
  Services: [
    'Website Development',
    'UI/UX Design',
    'AI Integration',
    'SaaS Development',
    'Brand Identity',
    'Motion Design',
  ],
  Company: [
    'About Us',
    'Our Process',
    'Portfolio',
    'Careers',
    'Blog',
    'Contact',
  ],
  Resources: [
    'Case Studies',
    'Design System',
    'Documentation',
    'Privacy Policy',
    'Terms of Service',
  ],
}

const socials = [
  {
    label: 'Twitter',
    href: '#',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    href: '#',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: 'Dribbble',
    href: '#',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0C5.374 0 0 5.373 0 12c0 6.628 5.374 12 12 12 6.628 0 12-5.372 12-12 0-6.627-5.372-12-12-12zm7.568 5.302a10.09 10.09 0 0 1 2.292 6.283 25.367 25.367 0 0 0-5.99-.567c-.368-.946-.75-1.78-1.15-2.459 2.284-.904 4.178-2.164 4.848-3.257zm-1.366-1.205c-.565.96-2.314 2.115-4.413 2.929C12.665 5.11 11.108 3.43 9.45 2.177A10.11 10.11 0 0 1 18.202 4.097zm-10.024-2.02c1.689 1.169 3.326 2.861 4.562 4.814C10.074 7.67 7.462 8.086 4.51 8.086c-.405 0-.807-.01-1.205-.028C4.1 4.915 5.82 3.117 8.178 2.077zm-6.14 9.996c.399.01.8.016 1.204.016 3.357 0 6.346-.52 8.763-1.512.292.562.57 1.141.836 1.742-4.065 1.127-7.065 4.284-8.135 8.217C3.116 18.394 2.038 15.818 2.038 13c0-.31.013-.617.037-.921l-.037-.006zM12 21.962a9.98 9.98 0 0 1-6.375-2.286c.91-3.635 3.607-6.478 7.316-7.57.824 2.165 1.455 4.482 1.811 6.905A9.958 9.958 0 0 1 12 21.962zm5.857-2.175c-.337-2.278-.932-4.46-1.7-6.497 1.945.23 3.95.71 5.637 1.393-.592 2.161-2.055 3.994-3.937 5.104z" />
      </svg>
    ),
  },
  {
    label: 'GitHub',
    href: '#',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
      </svg>
    ),
  },
]

export default function Footer() {
  const footerRef = useRef()

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        footerRef.current?.querySelectorAll('.footer-col'),
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: 'power3.out',
          stagger: 0.08,
          scrollTrigger: { trigger: footerRef.current, start: 'top 85%' },
        },
      )
    }, footerRef)

    return () => ctx.revert()
  }, [])

  return (
    <footer ref={footerRef} className="relative overflow-hidden">
      {/* Top divider */}
      <div className="divider" />

      {/* Upper footer */}
      <div className="container-xl py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10 lg:gap-12">
          {/* Brand column */}
          <div className="footer-col col-span-2 opacity-0">
            {/* Logo */}
            <div className="flex items-center gap-3 mb-5">
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center"
                style={{
                  background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
                }}
              >
                <svg width="18" height="18" viewBox="0 0 32 32" fill="none">
                  <path
                    d="M16 4L28 10V22L16 28L4 22V10L16 4Z"
                    stroke="white"
                    strokeWidth="2.5"
                    fill="none"
                  />
                  <path
                    d="M16 4L16 28M4 10L28 22M28 10L4 22"
                    stroke="rgba(255,255,255,0.5)"
                    strokeWidth="1.5"
                  />
                </svg>
              </div>
              <span
                className="text-xl font-bold"
                style={{
                  fontFamily: '"Clash Display", sans-serif',
                  letterSpacing: '-0.02em',
                }}
              >
                NEXUS
              </span>
            </div>

            <p
              className="text-sm leading-relaxed mb-6 max-w-xs"
              style={{ color: 'rgba(255,255,255,0.45)' }}
            >
              We build digital experiences that feel alive. Premium agency for
              modern brands ready to lead.
            </p>

            {/* Socials */}
            <div className="flex gap-3">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-300 hover:-translate-y-0.5 group"
                  style={{
                    background: 'rgba(255,255,255,0.05)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    color: 'rgba(255,255,255,0.45)',
                  }}
                >
                  <span className="group-hover:text-white transition-colors duration-300">
                    {social.icon}
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading} className="footer-col opacity-0">
              <h4
                className="text-xs font-semibold tracking-widest uppercase mb-5"
                style={{
                  color: 'rgba(255,255,255,0.35)',
                  fontFamily: 'Space Mono, monospace',
                  letterSpacing: '0.12em',
                }}
              >
                {heading}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <button
                      type="button"
                      className="text-sm transition-colors duration-200 hover:text-white relative group bg-transparent border-none p-0 cursor-pointer"
                      style={{ color: 'rgba(255,255,255,0.5)' }}
                    >
                      <span className="relative">
                        {link}
                        <span
                          className="absolute -bottom-0.5 left-0 h-px w-0 group-hover:w-full transition-all duration-300"
                          style={{
                            background:
                              'linear-gradient(to right, #3b82f6, #8b5cf6)',
                          }}
                        />
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="divider" />
      <div className="container-xl py-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p
            className="text-xs"
            style={{ color: 'rgba(255,255,255,0.25)', letterSpacing: '0.03em' }}
          >
            © {new Date().getFullYear()} NEXUS Digital Agency. All rights
            reserved.
          </p>
          <div className="flex items-center gap-2">
            <span
              className="w-1.5 h-1.5 rounded-full animate-pulse"
              style={{ background: '#22c55e' }}
            />
            <span
              className="text-xs"
              style={{ color: 'rgba(255,255,255,0.25)' }}
            >
              All systems operational
            </span>
          </div>
          <div className="flex gap-6">
            {['Privacy', 'Terms', 'Cookies'].map((item) => (
              <button
                key={item}
                type="button"
                className="text-xs transition-colors duration-200 hover:text-white bg-transparent border-none p-0 cursor-pointer"
                style={{ color: 'rgba(255,255,255,0.25)' }}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Big background text */}
      <div
        className="absolute -bottom-6 left-1/2 -translate-x-1/2 pointer-events-none select-none whitespace-nowrap"
        style={{
          fontFamily: '"Clash Display", sans-serif',
          fontSize: 'clamp(6rem, 20vw, 18rem)',
          fontWeight: 800,
          letterSpacing: '-0.04em',
          color: 'rgba(255,255,255,0.025)',
          lineHeight: 1,
        }}
      >
        NEXUS
      </div>
    </footer>
  )
}
