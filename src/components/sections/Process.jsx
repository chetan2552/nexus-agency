import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const steps = [
  {
    number: '01',
    title: 'Discovery',
    description:
      'Deep-dive sessions to understand your goals, audience, competitive landscape, and define success metrics.',
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.35-4.35" />
      </svg>
    ),
    color: '#3b82f6',
    duration: '1–2 weeks',
  },
  {
    number: '02',
    title: 'Strategy',
    description:
      'Information architecture, technical planning, and a detailed roadmap aligned to business objectives.',
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d="M2 20h.01M7 20v-4M12 20v-8M17 20v-12M22 4v16" />
      </svg>
    ),
    color: '#8b5cf6',
    duration: '1–2 weeks',
  },
  {
    number: '03',
    title: 'Design',
    description:
      'Wireframes, prototypes, and high-fidelity designs crafted with precision and reviewed collaboratively.',
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d="M12 19l7-7 3 3-7 7-3-3z" />
        <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
        <path d="M2 2l7.586 7.586" />
        <circle cx="11" cy="11" r="2" />
      </svg>
    ),
    color: '#06b6d4',
    duration: '2–4 weeks',
  },
  {
    number: '04',
    title: 'Development',
    description:
      'Production-grade code with performance optimization, animations, and comprehensive testing.',
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
    color: '#a855f7',
    duration: '4–8 weeks',
  },
  {
    number: '05',
    title: 'Launch',
    description:
      'Staged deployment with performance monitoring, post-launch optimization, and ongoing support.',
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d="M22 2L11 13" />
        <path d="M22 2L15 22 11 13 2 9l20-7z" />
      </svg>
    ),
    color: '#10b981',
    duration: '1 week',
  },
]

export default function Process() {
  const sectionRef = useRef()
  const labelRef = useRef()
  const headingRef = useRef()
  const stepsRef = useRef([])
  const lineRef = useRef()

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

      const lines = headingRef.current?.querySelectorAll('.proc-line')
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

      // Animated progress line
      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleY: 0, transformOrigin: 'top center' },
          {
            scaleY: 1,
            duration: 1.5,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 60%',
              end: 'bottom 80%',
              scrub: 1,
            },
          },
        )
      }

      // Step cards
      stepsRef.current.forEach((el, i) => {
        if (!el) return
        gsap.fromTo(
          el,
          { opacity: 0, x: i % 2 === 0 ? -40 : 40 },
          {
            opacity: 1,
            x: 0,
            duration: 0.8,
            ease: 'power3.out',
            delay: i * 0.1,
            scrollTrigger: { trigger: el, start: 'top 85%' },
          },
        )
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="process"
      ref={sectionRef}
      className="section-padding relative overflow-hidden"
    >
      {/* Background */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 30% 50%, rgba(59,130,246,0.05) 0%, transparent 60%)',
        }}
      />

      <div className="container-xl">
        {/* Header */}
        <div className="text-center mb-20">
          <div
            ref={labelRef}
            className="section-label justify-center mb-6 opacity-0"
          >
            How We Work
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
            {['A process built', 'for excellence.'].map((line, i) => (
              <span key={i} className="overflow-clip block">
                <span className="proc-line block opacity-0">
                  {i === 1 ? (
                    <span
                      style={{
                        background: 'linear-gradient(135deg, #60a5fa, #c084fc)',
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

        {/* Timeline */}
        <div className="relative max-w-3xl mx-auto">
          {/* Vertical line */}
          <div
            className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px -translate-x-1/2"
            style={{ background: 'rgba(255,255,255,0.06)' }}
          >
            <div
              ref={lineRef}
              className="absolute inset-0 w-full"
              style={{
                background:
                  'linear-gradient(to bottom, #3b82f6, #8b5cf6, #06b6d4, #a855f7, #10b981)',
                scaleY: 0,
              }}
            />
          </div>

          {/* Steps */}
          <div className="space-y-10 pl-16 md:pl-0">
            {steps.map((step, i) => (
              <div
                key={step.number}
                ref={(el) => (stepsRef.current[i] = el)}
                className={`relative flex gap-6 md:gap-12 items-start opacity-0 ${
                  i % 2 === 0
                    ? 'md:flex-row'
                    : 'md:flex-row-reverse md:text-right'
                }`}
              >
                {/* Node */}
                <div
                  className="absolute left-6 md:left-1/2 w-10 h-10 rounded-full flex items-center justify-center -translate-x-1/2 z-10 flex-shrink-0"
                  style={{
                    background: `linear-gradient(135deg, ${step.color}30, ${step.color}15)`,
                    border: `2px solid ${step.color}`,
                    color: step.color,
                    boxShadow: `0 0 20px ${step.color}30`,
                  }}
                >
                  {step.icon}
                </div>

                {/* Card — left side on desktop */}
                <div
                  className={`flex-1 md:w-[45%] ${i % 2 === 0 ? 'md:mr-auto md:pr-12' : 'md:ml-auto md:pl-12'}`}
                >
                  <div
                    className="card-premium p-6"
                    style={{ textAlign: i % 2 === 0 ? 'left' : undefined }}
                  >
                    {/* Duration badge */}
                    <div
                      className="flex items-center gap-2 mb-4"
                      style={{
                        justifyContent: i % 2 === 1 ? 'flex-end' : 'flex-start',
                      }}
                    >
                      <span
                        className="text-xs px-2.5 py-1 rounded-full font-mono"
                        style={{
                          background: `${step.color}15`,
                          color: step.color,
                          border: `1px solid ${step.color}25`,
                        }}
                      >
                        {step.duration}
                      </span>
                    </div>

                    <div
                      className="flex items-start gap-3 mb-3"
                      style={{
                        flexDirection: i % 2 === 1 ? 'row-reverse' : 'row',
                      }}
                    >
                      <span
                        className="text-3xl font-bold opacity-20"
                        style={{
                          fontFamily: '"Clash Display", sans-serif',
                          color: step.color,
                        }}
                      >
                        {step.number}
                      </span>
                      <h3
                        className="text-xl font-semibold"
                        style={{
                          fontFamily: '"Clash Display", sans-serif',
                          color: 'rgba(255,255,255,0.95)',
                        }}
                      >
                        {step.title}
                      </h3>
                    </div>

                    <p
                      className="text-sm leading-relaxed"
                      style={{ color: 'rgba(255,255,255,0.5)' }}
                    >
                      {step.description}
                    </p>
                  </div>
                </div>

                {/* Spacer for alternating layout */}
                <div className="hidden md:block flex-1 md:w-[45%]" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
