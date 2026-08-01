import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function CTA() {
  const sectionRef = useRef()
  const headingRef = useRef()
  const subRef = useRef()
  const btnRef = useRef()
  const bgRef = useRef()
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 })

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading
      const lines = headingRef.current?.querySelectorAll('.cta-line')
      if (lines) {
        gsap.fromTo(
          lines,
          { y: '110%', opacity: 0 },
          {
            y: '0%',
            opacity: 1,
            duration: 1,
            ease: 'power4.out',
            stagger: 0.1,
            scrollTrigger: { trigger: headingRef.current, start: 'top 80%' },
          },
        )
      }

      gsap.fromTo(
        subRef.current,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          scrollTrigger: { trigger: subRef.current, start: 'top 85%' },
        },
      )

      gsap.fromTo(
        btnRef.current,
        { opacity: 0, y: 24, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: { trigger: btnRef.current, start: 'top 90%' },
        },
      )

      // Background parallax
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: (self) => {
          if (bgRef.current) {
            gsap.set(bgRef.current, { y: self.progress * 60 - 30 })
          }
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const handleMouseMove = (e) => {
    const rect = sectionRef.current?.getBoundingClientRect()
    if (!rect) return
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    setMousePos({ x, y })
  }

  return (
    <section
      id="cta"
      ref={sectionRef}
      className="relative overflow-hidden py-40"
      onMouseMove={handleMouseMove}
    >
      {/* Deep background */}
      <div className="absolute inset-0" style={{ background: '#050507' }} />

      {/* Animated gradient that follows mouse */}
      <div
        ref={bgRef}
        className="absolute inset-0 pointer-events-none transition-all duration-700"
        style={{
          background: `radial-gradient(ellipse 60% 60% at ${mousePos.x}% ${mousePos.y}%, rgba(59,130,246,0.14) 0%, rgba(139,92,246,0.08) 40%, transparent 70%)`,
        }}
      />

      {/* Static glows */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(59,130,246,0.08) 0%, transparent 70%)',
          filter: 'blur(40px)',
        }}
      />

      {/* Grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Floating orbs */}
      <div
        className="absolute top-20 left-20 w-32 h-32 rounded-full pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(59,130,246,0.15), transparent 70%)',
          animation: 'floatY 8s ease-in-out infinite',
          filter: 'blur(20px)',
        }}
      />
      <div
        className="absolute bottom-20 right-20 w-48 h-48 rounded-full pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(139,92,246,0.15), transparent 70%)',
          animation: 'floatY 10s ease-in-out infinite reverse',
          filter: 'blur(30px)',
        }}
      />
      <div
        className="absolute top-1/2 right-32 w-24 h-24 rounded-full pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(6,182,212,0.12), transparent 70%)',
          animation: 'floatY 7s ease-in-out infinite 2s',
          filter: 'blur(15px)',
        }}
      />

      <div className="container-xl relative text-center" style={{ zIndex: 10 }}>
        {/* Eyebrow */}
        <div className="flex justify-center mb-8">
          <div
            className="flex items-center gap-2 px-4 py-2 rounded-full"
            style={{
              background: 'rgba(59,130,246,0.1)',
              border: '1px solid rgba(59,130,246,0.2)',
            }}
          >
            <span
              className="w-1.5 h-1.5 rounded-full"
              style={{ background: '#3b82f6', boxShadow: '0 0 6px #3b82f6' }}
            />
            <span
              className="text-xs font-mono tracking-widest uppercase"
              style={{ color: 'rgba(96,165,250,0.9)' }}
            >
              Start your project
            </span>
          </div>
        </div>

        {/* Heading */}
        <h2
          ref={headingRef}
          className="font-display mb-8"
          style={{
            fontFamily: '"Clash Display", sans-serif',
            fontSize: 'clamp(2.8rem, 7vw, 6.5rem)',
            fontWeight: 700,
            lineHeight: 1.0,
            letterSpacing: '-0.03em',
          }}
        >
          {[`Let's Build`, 'Something', 'Extraordinary.'].map((line, i) => (
            <span key={i} className="overflow-clip block">
              <span
                className="cta-line block opacity-0"
                style={{
                  background:
                    i === 2
                      ? 'linear-gradient(135deg, #60a5fa 0%, #818cf8 40%, #c084fc 100%)'
                      : 'linear-gradient(135deg, #ffffff, rgba(255,255,255,0.85))',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                {line}
              </span>
            </span>
          ))}
        </h2>

        {/* Sub */}
        <p
          ref={subRef}
          className="max-w-2xl mx-auto mb-12 text-lg opacity-0"
          style={{ color: 'rgba(255,255,255,0.5)', lineHeight: 1.7 }}
        >
          Partner with NEXUS to create digital experiences that your competitors
          can only dream of. Let&apos;s make something the world hasn&apos;t
          seen yet.
        </p>

        {/* Buttons */}
        <div
          ref={btnRef}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 opacity-0"
        >
          <a
            href="mailto:hello@nexus.studio"
            className="btn-primary text-base px-8 py-4"
          >
            <span>Start a Conversation</span>
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M22 2L11 13M22 2L15 22 11 13 2 9l20-7z" />
            </svg>
          </a>
          <a
            href="mailto:hello@nexus.studio"
            className="text-base font-semibold flex items-center gap-2 transition-all duration-300 hover:opacity-100"
            style={{
              color: 'rgba(255,255,255,0.5)',
              borderBottom: '1px solid rgba(255,255,255,0.2)',
              paddingBottom: '4px',
            }}
          >
            hello@nexus.studio
          </a>
        </div>

        {/* Trust indicators */}
        <div className="flex flex-wrap items-center justify-center gap-8 mt-16">
          {[
            { icon: '⚡', text: 'Response within 24h' },
            { icon: '🔒', text: 'Strict NDA available' },
            { icon: '🌍', text: 'Remote-first team' },
          ].map((item) => (
            <div key={item.text} className="flex items-center gap-2">
              <span>{item.icon}</span>
              <span
                className="text-sm"
                style={{ color: 'rgba(255,255,255,0.4)' }}
              >
                {item.text}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
