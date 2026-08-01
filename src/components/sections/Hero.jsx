import { useEffect, useRef, Suspense, lazy } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

const HeroScene = lazy(() => import('../3d/HeroScene'))

gsap.registerPlugin(ScrollTrigger)

export default function Hero() {
  const mouse = useRef({ x: 0, y: 0 })
  const sectionRef = useRef()
  const headlineRef = useRef()
  const subRef = useRef()
  const ctaRef = useRef()
  const badgeRef = useRef()
  const scrollHintRef = useRef()
  const canvasWrapRef = useRef()

  useEffect(() => {
    const handleMouseMove = (e) => {
      const { clientX, clientY } = e
      const w = window.innerWidth
      const h = window.innerHeight
      mouse.current.x = (clientX / w - 0.5) * 2
      mouse.current.y = -(clientY / h - 0.5) * 2
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.5 })

    // Badge
    tl.fromTo(
      badgeRef.current,
      { opacity: 0, y: 16, scale: 0.95 },
      { opacity: 1, y: 0, scale: 1, duration: 0.7, ease: 'power3.out' },
    )

    // Headline words stagger
    const words = headlineRef.current?.querySelectorAll('.hero-word')
    if (words?.length) {
      tl.fromTo(
        words,
        { y: '110%', opacity: 0 },
        {
          y: '0%',
          opacity: 1,
          duration: 0.9,
          ease: 'power4.out',
          stagger: 0.06,
        },
        '-=0.4',
      )
    }

    // Subheadline
    tl.fromTo(
      subRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' },
      '-=0.5',
    )

    // CTA buttons
    tl.fromTo(
      ctaRef.current?.children,
      { opacity: 0, y: 20, scale: 0.95 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.6,
        ease: 'power3.out',
        stagger: 0.1,
      },
      '-=0.4',
    )

    // Scroll hint
    tl.fromTo(
      scrollHintRef.current,
      { opacity: 0, y: 10 },
      { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' },
      '-=0.2',
    )

    // Scroll-based canvas fade + parallax
    ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top top',
      end: 'bottom top',
      scrub: true,
      onUpdate: (self) => {
        if (canvasWrapRef.current) {
          gsap.set(canvasWrapRef.current, {
            opacity: 1 - self.progress * 1.2,
            y: self.progress * 80,
          })
        }
      },
    })

    return () => ScrollTrigger.getAll().forEach((t) => t.kill())
  }, [])

  const heroWords = [
    'We Build',
    'Digital',
    'Experiences',
    'That Feel',
    'Alive.',
  ]

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Gradient background layers */}
      <div className="absolute inset-0 bg-bg" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 50% 50%, rgba(59,130,246,0.12) 0%, rgba(139,92,246,0.06) 40%, transparent 70%)',
        }}
      />
      <div
        className="absolute bottom-0 left-0 right-0 h-64 pointer-events-none"
        style={{
          background: 'linear-gradient(to top, #050507 0%, transparent 100%)',
          zIndex: 5,
        }}
      />

      {/* 3D Canvas */}
      <div
        ref={canvasWrapRef}
        className="absolute inset-0"
        style={{ zIndex: 1 }}
      >
        <Suspense fallback={null}>
          <HeroScene mouse={mouse} />
        </Suspense>
      </div>

      {/* Grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px',
          zIndex: 2,
        }}
      />

      {/* Content */}
      <div className="relative container-xl text-center" style={{ zIndex: 10 }}>
        {/* Badge */}
        <div ref={badgeRef} className="flex justify-center mb-8 opacity-0">
          <div
            className="flex items-center gap-2 px-4 py-2 rounded-full glass"
            style={{ border: '1px solid rgba(59,130,246,0.25)' }}
          >
            <span
              className="w-2 h-2 rounded-full animate-pulse"
              style={{ background: '#06b6d4' }}
            />
            <span
              className="text-xs font-mono tracking-widest uppercase"
              style={{ color: 'rgba(6,182,212,0.9)' }}
            >
              Available for new projects
            </span>
          </div>
        </div>

        {/* Headline */}
        <h1
          ref={headlineRef}
          className="font-display mb-8"
          style={{
            fontFamily: '"Clash Display", sans-serif',
            fontSize: 'clamp(2.8rem, 8vw, 7.5rem)',
            fontWeight: 700,
            lineHeight: 1.0,
            letterSpacing: '-0.03em',
          }}
        >
          {heroWords.map((word, i) => (
            <span key={i} className="overflow-clip inline-block mr-[0.2em]">
              <span
                className="hero-word inline-block"
                style={{
                  opacity: 0,
                  background:
                    i === 4
                      ? 'linear-gradient(135deg, #60a5fa 0%, #818cf8 40%, #c084fc 100%)'
                      : 'linear-gradient(135deg, #ffffff 0%, rgba(255,255,255,0.85) 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                {word}
              </span>
            </span>
          ))}
        </h1>

        {/* Subheadline */}
        <p
          ref={subRef}
          className="max-w-2xl mx-auto mb-12 opacity-0"
          style={{
            fontSize: 'clamp(1rem, 2vw, 1.2rem)',
            color: 'rgba(255,255,255,0.55)',
            lineHeight: 1.7,
            letterSpacing: '0.01em',
          }}
        >
          Premium websites, AI products, and immersive digital experiences for
          forward-thinking brands.
        </p>

        {/* CTAs */}
        <div
          ref={ctaRef}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20"
        >
          <a href="#cta" className="btn-primary">
            <span>Start a Project</span>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M7 17L17 7M17 7H7M17 7V17" />
            </svg>
          </a>
          <a href="#portfolio" className="btn-secondary">
            <span>View Our Work</span>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </div>

        {/* Scroll indicator */}
        <div
          ref={scrollHintRef}
          className="flex flex-col items-center gap-3 opacity-0"
        >
          <span
            className="text-xs font-mono tracking-[0.2em] uppercase"
            style={{ color: 'rgba(255,255,255,0.25)' }}
          >
            Scroll to explore
          </span>
          <div
            className="w-px h-12 rounded-full overflow-hidden"
            style={{ background: 'rgba(255,255,255,0.1)' }}
          >
            <div
              className="w-full rounded-full"
              style={{
                background: 'linear-gradient(to bottom, #3b82f6, transparent)',
                height: '40%',
                animation: 'scanLine 2s ease-in-out infinite',
              }}
            />
          </div>
        </div>
      </div>

      {/* Bottom stats ticker */}
      <div
        className="absolute bottom-0 left-0 right-0 border-t flex items-center"
        style={{
          borderColor: 'rgba(255,255,255,0.06)',
          background: 'rgba(5,5,7,0.6)',
          backdropFilter: 'blur(10px)',
          zIndex: 10,
        }}
      >
        <div className="container-xl py-4">
          <div className="flex flex-wrap items-center justify-between gap-6">
            {[
              { label: 'Projects Delivered', value: '200+' },
              { label: 'Client Satisfaction', value: '98%' },
              { label: 'Countries Served', value: '35+' },
              { label: 'Years of Excellence', value: '8+' },
            ].map((stat, i) => (
              <div key={i} className="flex items-center gap-3">
                <span
                  className="font-display text-xl font-bold"
                  style={{
                    fontFamily: '"Clash Display", sans-serif',
                    background: 'linear-gradient(135deg, #60a5fa, #a78bfa)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  {stat.value}
                </span>
                <span
                  className="text-xs"
                  style={{ color: 'rgba(255,255,255,0.4)' }}
                >
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
