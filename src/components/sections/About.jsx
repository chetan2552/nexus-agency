import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const highlights = [
  { value: '200+', label: 'Projects Delivered' },
  { value: '8+', label: 'Years in Industry' },
  { value: '$50M+', label: 'Revenue Generated' },
  { value: '98%', label: 'Satisfaction Rate' },
]

export default function About() {
  const sectionRef = useRef()
  const labelRef = useRef()
  const headingRef = useRef()
  const textRefs = useRef([])
  const imageRef = useRef()
  const statsRef = useRef()
  const taglineRef = useRef()

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Label
      gsap.fromTo(
        labelRef.current,
        { opacity: 0, x: -20 },
        {
          opacity: 1,
          x: 0,
          duration: 0.7,
          scrollTrigger: { trigger: labelRef.current, start: 'top 85%' },
        },
      )

      // Heading lines reveal
      const lines = headingRef.current?.querySelectorAll('.about-line')
      if (lines) {
        gsap.fromTo(
          lines,
          { y: '110%', opacity: 0 },
          {
            y: '0%',
            opacity: 1,
            duration: 0.9,
            ease: 'power4.out',
            stagger: 0.08,
            scrollTrigger: { trigger: headingRef.current, start: 'top 80%' },
          },
        )
      }

      // Body text paragraphs
      textRefs.current.forEach((el, i) => {
        if (!el) return
        gsap.fromTo(
          el,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            delay: i * 0.1,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 85%' },
          },
        )
      })

      // Image parallax
      if (imageRef.current) {
        gsap.fromTo(
          imageRef.current,
          { opacity: 0, scale: 0.92, y: 30 },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 1.2,
            ease: 'power3.out',
            scrollTrigger: { trigger: imageRef.current, start: 'top 80%' },
          },
        )
      }

      // Stats
      const statItems = statsRef.current?.querySelectorAll('.stat-item')
      if (statItems) {
        gsap.fromTo(
          statItems,
          { opacity: 0, y: 30, scale: 0.95 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.6,
            ease: 'power3.out',
            stagger: 0.1,
            scrollTrigger: { trigger: statsRef.current, start: 'top 80%' },
          },
        )
      }

      // Tagline
      gsap.fromTo(
        taglineRef.current,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          scrollTrigger: { trigger: taglineRef.current, start: 'top 85%' },
        },
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="about"
      ref={sectionRef}
      className="section-padding relative overflow-hidden"
    >
      {/* Background glow */}
      <div
        className="absolute top-1/2 -translate-y-1/2 -left-64 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(139,92,246,0.08) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }}
      />

      <div className="container-xl">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left — Text */}
          <div>
            <div ref={labelRef} className="section-label mb-6 opacity-0">
              About the Agency
            </div>

            <h2
              ref={headingRef}
              className="font-display mb-8"
              style={{
                fontFamily: '"Clash Display", sans-serif',
                fontSize: 'clamp(2.2rem, 4vw, 3.8rem)',
                fontWeight: 700,
                lineHeight: 1.1,
                letterSpacing: '-0.025em',
              }}
            >
              {['We craft', 'digital futures', 'for bold brands.'].map(
                (line, i) => (
                  <span key={i} className="overflow-clip block">
                    <span className="about-line block" style={{ opacity: 0 }}>
                      {i === 1 ? (
                        <span
                          style={{
                            background:
                              'linear-gradient(135deg, #60a5fa 0%, #c084fc 100%)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            backgroundClip: 'text',
                          }}
                        >
                          {line}
                        </span>
                      ) : (
                        line
                      )}
                    </span>
                  </span>
                ),
              )}
            </h2>

            {[
              "NEXUS is a full-service digital agency where technology meets artistry. We partner with ambitious brands to design and build digital experiences that don't just look stunning — they perform, convert, and inspire.",
              'Founded on the belief that great design is the intersection of aesthetic beauty and functional precision, we bring together world-class designers, engineers, and strategists to deliver work that defines categories.',
              "From AI-powered platforms to immersive brand experiences, we operate at the frontier of what's possible on the web — and then push further.",
            ].map((text, i) => (
              <p
                key={i}
                ref={(el) => (textRefs.current[i] = el)}
                className="mb-5 leading-relaxed opacity-0"
                style={{
                  color: 'rgba(255,255,255,0.6)',
                  fontSize: '1.05rem',
                }}
              >
                {text}
              </p>
            ))}

            {/* Divider */}
            <div className="divider my-8" />

            {/* Tagline */}
            <div ref={taglineRef} className="flex items-start gap-4 opacity-0">
              <div
                className="mt-1 w-8 h-8 rounded-lg flex-shrink-0 flex items-center justify-center"
                style={{
                  background:
                    'linear-gradient(135deg, rgba(59,130,246,0.2), rgba(139,92,246,0.2))',
                  border: '1px solid rgba(59,130,246,0.25)',
                }}
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#60a5fa"
                  strokeWidth="2"
                >
                  <path d="M12 2L2 7l10 5 10-5-10-5z" />
                  <path d="M2 17l10 5 10-5M2 12l10 5 10-5" />
                </svg>
              </div>
              <div>
                <p className="font-semibold text-white mb-1">
                  Precision-crafted, performance-first
                </p>
                <p
                  className="text-sm"
                  style={{ color: 'rgba(255,255,255,0.45)' }}
                >
                  Every pixel intentional. Every interaction memorable.
                </p>
              </div>
            </div>
          </div>

          {/* Right — Visual */}
          <div>
            {/* Stats grid */}
            <div ref={statsRef} className="grid grid-cols-2 gap-4 mb-8">
              {highlights.map((stat, i) => (
                <div key={i} className="stat-item card-premium p-6 opacity-0">
                  <div
                    className="text-4xl font-bold mb-2"
                    style={{
                      fontFamily: '"Clash Display", sans-serif',
                      background: 'linear-gradient(135deg, #60a5fa, #a78bfa)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                      letterSpacing: '-0.02em',
                    }}
                  >
                    {stat.value}
                  </div>
                  <p
                    className="text-sm"
                    style={{ color: 'rgba(255,255,255,0.5)' }}
                  >
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            {/* Feature highlight card */}
            <div
              ref={imageRef}
              className="card-premium p-8 opacity-0 relative overflow-hidden"
            >
              {/* Glow */}
              <div
                className="absolute -top-16 -right-16 w-48 h-48 rounded-full pointer-events-none"
                style={{
                  background:
                    'radial-gradient(circle, rgba(59,130,246,0.2), transparent 70%)',
                }}
              />

              <div className="flex items-center gap-3 mb-6">
                <div
                  className="w-2 h-2 rounded-full animate-pulse"
                  style={{ background: '#22c55e' }}
                />
                <span
                  className="text-xs font-mono tracking-widest uppercase"
                  style={{ color: 'rgba(255,255,255,0.4)' }}
                >
                  Our Philosophy
                </span>
              </div>

              <blockquote
                className="text-xl font-medium leading-relaxed mb-6"
                style={{
                  color: 'rgba(255,255,255,0.85)',
                  letterSpacing: '-0.01em',
                }}
              >
                &ldquo;We don&apos;t build websites. We engineer digital
                presences that position brands as leaders in their
                industries.&rdquo;
              </blockquote>

              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm"
                  style={{
                    background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
                    fontFamily: '"Clash Display", sans-serif',
                  }}
                >
                  A
                </div>
                <div>
                  <p className="font-semibold text-sm">Alex Chen</p>
                  <p
                    className="text-xs"
                    style={{ color: 'rgba(255,255,255,0.4)' }}
                  >
                    Founder & Creative Director
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
