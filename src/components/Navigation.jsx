import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#portfolio' },
  { label: 'Process', href: '#process' },
  { label: 'About', href: '#about' },
]

export default function Navigation({ lenis }) {
  const navRef = useRef()
  const progressRef = useRef()
  const [isScrolled, setIsScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const mobileMenuRef = useRef()

  useEffect(() => {
    // Scroll progress bar
    const updateProgress = () => {
      const scrollTop = window.scrollY
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight
      const progress = scrollTop / docHeight
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${progress})`
      }
      setIsScrolled(scrollTop > 50)
    }

    window.addEventListener('scroll', updateProgress, { passive: true })

    // Animate nav in
    gsap.fromTo(
      navRef.current,
      { y: -20, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 0.2 },
    )

    return () => window.removeEventListener('scroll', updateProgress)
  }, [])

  // Mobile menu animation
  useEffect(() => {
    if (!mobileMenuRef.current) return
    if (menuOpen) {
      gsap.fromTo(
        mobileMenuRef.current,
        { opacity: 0, y: -10 },
        { opacity: 1, y: 0, duration: 0.4, ease: 'power3.out' },
      )
    }
  }, [menuOpen])

  const handleNavClick = (e, href) => {
    e.preventDefault()
    setMenuOpen(false)
    const target = document.querySelector(href)
    if (target) {
      if (lenis?.current) {
        lenis.current.scrollTo(target, { offset: -80, duration: 1.5 })
      } else {
        target.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }

  return (
    <>
      {/* Scroll progress */}
      <div
        ref={progressRef}
        className="scroll-progress"
        style={{ transform: 'scaleX(0)' }}
      />

      <nav
        ref={navRef}
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          background: isScrolled ? 'rgba(5,5,7,0.85)' : 'transparent',
          backdropFilter: isScrolled ? 'blur(20px)' : 'none',
          borderBottom: isScrolled
            ? '1px solid rgba(255,255,255,0.06)'
            : '1px solid transparent',
        }}
      >
        <div className="container-xl">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <a
              href="#hero"
              className="flex items-center gap-3 group"
              onClick={(e) => handleNavClick(e, '#hero')}
            >
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center relative overflow-hidden"
                style={{
                  background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
                }}
              >
                <svg width="16" height="16" viewBox="0 0 32 32" fill="none">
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
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    background: 'linear-gradient(135deg, #60a5fa, #a78bfa)',
                  }}
                />
              </div>
              <span
                className="text-lg font-bold tracking-tight"
                style={{
                  fontFamily: '"Clash Display", sans-serif',
                  letterSpacing: '-0.02em',
                }}
              >
                NEXUS
              </span>
            </a>

            {/* Desktop nav links */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="relative text-sm font-medium group"
                  style={{ color: 'rgba(255,255,255,0.65)' }}
                >
                  <span className="relative z-10 transition-colors duration-300 group-hover:text-white">
                    {link.label}
                  </span>
                  <span
                    className="absolute -bottom-0.5 left-0 h-px w-0 group-hover:w-full transition-all duration-300"
                    style={{
                      background: 'linear-gradient(to right, #3b82f6, #8b5cf6)',
                    }}
                  />
                </a>
              ))}
            </div>

            {/* CTA + mobile toggle */}
            <div className="flex items-center gap-4">
              <a
                href="#cta"
                onClick={(e) => handleNavClick(e, '#cta')}
                className="hidden md:inline-flex items-center gap-2 text-sm font-semibold px-5 py-2.5 rounded-full transition-all duration-300 hover:shadow-glow-blue hover:-translate-y-0.5"
                style={{
                  background:
                    'linear-gradient(135deg, rgba(59,130,246,0.15), rgba(139,92,246,0.15))',
                  border: '1px solid rgba(59,130,246,0.3)',
                  color: 'rgba(147,197,253,0.95)',
                }}
              >
                Start a Project
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M7 17L17 7M17 7H7M17 7V17" />
                </svg>
              </a>

              {/* Hamburger */}
              <button
                className="md:hidden w-10 h-10 flex items-center justify-center rounded-lg"
                style={{
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.08)',
                }}
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Toggle menu"
              >
                <div className="flex flex-col gap-1.5 w-5">
                  <span
                    className="h-px w-full transition-all duration-300"
                    style={{
                      background: 'white',
                      transform: menuOpen
                        ? 'rotate(45deg) translate(3px, 4px)'
                        : 'none',
                    }}
                  />
                  <span
                    className="h-px transition-all duration-300"
                    style={{
                      background: 'white',
                      width: menuOpen ? '0%' : '100%',
                    }}
                  />
                  <span
                    className="h-px w-full transition-all duration-300"
                    style={{
                      background: 'white',
                      transform: menuOpen
                        ? 'rotate(-45deg) translate(3px, -4px)'
                        : 'none',
                    }}
                  />
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div
            ref={mobileMenuRef}
            className="md:hidden border-t"
            style={{
              background: 'rgba(5,5,7,0.95)',
              backdropFilter: 'blur(20px)',
              borderColor: 'rgba(255,255,255,0.06)',
            }}
          >
            <div className="container-xl py-6 flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="text-base font-medium py-2 transition-colors duration-200 hover:text-white"
                  style={{ color: 'rgba(255,255,255,0.6)' }}
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#cta"
                onClick={(e) => handleNavClick(e, '#cta')}
                className="btn-primary mt-2 self-start"
              >
                <span>Start a Project</span>
              </a>
            </div>
          </div>
        )}
      </nav>
    </>
  )
}
