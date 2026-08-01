import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const testimonials = [
  {
    name: 'Sarah Mitchell',
    role: 'CEO, Luminary Finance',
    avatar: 'SM',
    color: '#3b82f6',
    quote:
      'NEXUS transformed our entire digital presence. The new platform increased our conversion rate by 340% within the first month. Absolutely exceptional work — they delivered beyond what we thought was possible.',
    rating: 5,
    project: 'SaaS Platform',
  },
  {
    name: 'David Chen',
    role: 'Founder, NeuralMind AI',
    avatar: 'DC',
    color: '#8b5cf6',
    quote:
      'Working with NEXUS felt like having a world-class team embedded inside our company. They understood our vision immediately and built something that genuinely impressed our enterprise clients. Worth every penny.',
    rating: 5,
    project: 'AI Product',
  },
  {
    name: 'Emma Rodriguez',
    role: 'CMO, Apex Commerce',
    avatar: 'ER',
    color: '#06b6d4',
    quote:
      "The 3D product experience they built for us is unlike anything I've seen in e-commerce. Our average order value went up 60% and users spend 4x more time on product pages. Simply extraordinary.",
    rating: 5,
    project: 'E-Commerce',
  },
  {
    name: 'Marcus Johnson',
    role: 'Director, VaultPro Security',
    avatar: 'MJ',
    color: '#10b981',
    quote:
      'NEXUS delivered a complex security dashboard in record time without compromising quality. Their attention to detail and technical depth is genuinely impressive. They are our agency partner for life.',
    rating: 5,
    project: 'Web Application',
  },
  {
    name: 'Priya Patel',
    role: 'Brand Director, Solstice',
    avatar: 'PP',
    color: '#f59e0b',
    quote:
      "The brand identity NEXUS created repositioned us in the premium market instantly. Our new visual language is being referenced by competitors. They didn't just rebrand us — they redefined our market position.",
    rating: 5,
    project: 'Brand Identity',
  },
]

function StarRating({ count = 5 }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: count }).map((_, i) => (
        <svg
          key={i}
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="#f59e0b"
          stroke="none"
        >
          <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
        </svg>
      ))}
    </div>
  )
}

export default function Testimonials() {
  const sectionRef = useRef()
  const labelRef = useRef()
  const headingRef = useRef()
  const trackRef = useRef()
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const ctx = gsap.context(() => {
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

      const lines = headingRef.current?.querySelectorAll('.test-line')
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
    }, sectionRef)

    // Auto-advance
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length)
    }, 5000)

    return () => {
      ctx.revert()
      clearInterval(interval)
    }
  }, [])

  useEffect(() => {
    if (!trackRef.current) return
    gsap.to(trackRef.current, {
      x: `-${current * (100 / testimonials.length)}%`,
      duration: 0.8,
      ease: 'power3.inOut',
    })
  }, [current])

  const goTo = (index) => setCurrent(index)
  const prev = () =>
    setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length)
  const next = () => setCurrent((c) => (c + 1) % testimonials.length)

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      className="section-padding relative overflow-hidden"
    >
      {/* Background */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 80% 50%, rgba(139,92,246,0.07) 0%, transparent 60%)',
        }}
      />

      <div className="container-xl">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-16">
          <div>
            <div ref={labelRef} className="section-label mb-6 opacity-0">
              Client Stories
            </div>
            <h2
              ref={headingRef}
              className="font-display"
              style={{
                fontFamily: '"Clash Display", sans-serif',
                fontSize: 'clamp(2rem, 4vw, 3.5rem)',
                fontWeight: 700,
                lineHeight: 1.1,
                letterSpacing: '-0.025em',
              }}
            >
              {['Trusted by', 'the best brands.'].map((line, i) => (
                <span key={i} className="overflow-clip block">
                  <span className="test-line block opacity-0">
                    {i === 1 ? (
                      <span
                        style={{
                          background:
                            'linear-gradient(135deg, #60a5fa, #c084fc)',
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
              ))}
            </h2>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-3">
            <button
              onClick={prev}
              className="w-11 h-11 rounded-full flex items-center justify-center transition-all duration-300 hover:-translate-y-0.5"
              style={{
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.1)',
                color: 'rgba(255,255,255,0.7)',
              }}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>
            <button
              onClick={next}
              className="w-11 h-11 rounded-full flex items-center justify-center transition-all duration-300 hover:-translate-y-0.5"
              style={{
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.1)',
                color: 'rgba(255,255,255,0.7)',
              }}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>
          </div>
        </div>

        {/* Slider */}
        <div className="overflow-hidden">
          <div
            ref={trackRef}
            className="flex"
            style={{ width: `${testimonials.length * 100}%` }}
          >
            {testimonials.map((t, i) => (
              <div
                key={i}
                style={{ width: `${100 / testimonials.length}%` }}
                className="px-2"
              >
                <div className="glass-strong rounded-2xl p-8 relative overflow-hidden h-full">
                  {/* Glow */}
                  <div
                    className="absolute -top-12 -right-12 w-40 h-40 rounded-full pointer-events-none"
                    style={{
                      background: `radial-gradient(circle, ${t.color}20, transparent 70%)`,
                    }}
                  />

                  {/* Quote mark */}
                  <div
                    className="absolute top-6 right-8 text-6xl font-bold opacity-10 pointer-events-none"
                    style={{
                      fontFamily: 'Georgia, serif',
                      color: t.color,
                      lineHeight: 1,
                    }}
                  >
                    &ldquo;
                  </div>

                  {/* Stars */}
                  <StarRating count={t.rating} />

                  {/* Quote */}
                  <blockquote
                    className="mt-5 mb-8 text-base leading-relaxed"
                    style={{
                      color: 'rgba(255,255,255,0.8)',
                      fontSize: '1.05rem',
                      lineHeight: 1.75,
                    }}
                  >
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>

                  {/* Author */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-11 h-11 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0"
                        style={{
                          background: `linear-gradient(135deg, ${t.color}60, ${t.color}30)`,
                          border: `1px solid ${t.color}40`,
                        }}
                      >
                        {t.avatar}
                      </div>
                      <div>
                        <p
                          className="font-semibold text-sm"
                          style={{ color: 'rgba(255,255,255,0.9)' }}
                        >
                          {t.name}
                        </p>
                        <p
                          className="text-xs"
                          style={{ color: 'rgba(255,255,255,0.4)' }}
                        >
                          {t.role}
                        </p>
                      </div>
                    </div>
                    <span
                      className="text-xs px-2.5 py-1 rounded-full hidden sm:block"
                      style={{
                        background: `${t.color}15`,
                        color: t.color,
                        border: `1px solid ${t.color}25`,
                      }}
                    >
                      {t.project}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Dots */}
        <div className="flex items-center justify-center gap-2 mt-8">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              className="rounded-full transition-all duration-300"
              style={{
                width: i === current ? '24px' : '8px',
                height: '8px',
                background:
                  i === current
                    ? 'linear-gradient(to right, #3b82f6, #8b5cf6)'
                    : 'rgba(255,255,255,0.2)',
              }}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
