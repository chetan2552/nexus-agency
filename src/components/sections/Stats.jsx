import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const stats = [
  {
    value: 200,
    suffix: '+',
    label: 'Projects Delivered',
    description: 'Across 35+ countries',
    color: '#3b82f6',
  },
  {
    value: 98,
    suffix: '%',
    label: 'Client Satisfaction',
    description: 'Measured post-delivery',
    color: '#8b5cf6',
  },
  {
    value: 50,
    prefix: '$',
    suffix: 'M+',
    label: 'Revenue Generated',
    description: 'For our clients in 2024',
    color: '#06b6d4',
  },
  {
    value: 8,
    suffix: '+',
    label: 'Years of Excellence',
    description: 'Industry-defining work',
    color: '#a855f7',
  },
]

function AnimatedCounter({
  value,
  prefix = '',
  suffix = '',
  color,
  isVisible,
}) {
  const [displayValue, setDisplayValue] = useState(0)
  const counterRef = useRef(null)

  useEffect(() => {
    if (!isVisible) return

    const obj = { val: 0 }
    gsap.to(obj, {
      val: value,
      duration: 2,
      ease: 'power2.out',
      onUpdate: () => {
        setDisplayValue(Math.round(obj.val))
      },
    })
  }, [isVisible, value])

  return (
    <span
      ref={counterRef}
      className="font-bold tabular-nums"
      style={{
        fontFamily: '"Clash Display", sans-serif',
        fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
        lineHeight: 1,
        letterSpacing: '-0.02em',
        background: `linear-gradient(135deg, ${color}, ${color}aa)`,
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
      }}
    >
      {prefix}
      {displayValue}
      {suffix}
    </span>
  )
}

export default function Stats() {
  const sectionRef = useRef()
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top 70%',
      onEnter: () => setIsVisible(true),
      once: true,
    })

    const ctx = gsap.context(() => {
      const items = sectionRef.current?.querySelectorAll('.stat-card')
      if (items) {
        gsap.fromTo(
          items,
          { opacity: 0, y: 40, scale: 0.95 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.7,
            ease: 'power3.out',
            stagger: 0.1,
            scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
          },
        )
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="section-padding relative overflow-hidden"
    >
      {/* Background */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, transparent 0%, rgba(13,13,22,0.8) 50%, transparent 100%)',
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 50%, rgba(59,130,246,0.06) 0%, transparent 70%)',
        }}
      />

      <div className="container-xl">
        {/* Top text */}
        <div className="text-center mb-16">
          <p
            className="text-base"
            style={{
              color: 'rgba(255,255,255,0.4)',
              fontFamily: 'Space Mono, monospace',
              letterSpacing: '0.05em',
            }}
          >
            Measured in results, not promises.
          </p>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {stats.map((stat, i) => (
            <div
              key={i}
              className="stat-card card-premium p-8 text-center relative overflow-hidden opacity-0"
            >
              {/* Glow spot */}
              <div
                className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-24 -translate-y-1/2 rounded-full pointer-events-none"
                style={{
                  background: `radial-gradient(circle, ${stat.color}25, transparent 70%)`,
                }}
              />

              {/* Number */}
              <div className="mb-3">
                <AnimatedCounter
                  value={stat.value}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                  color={stat.color}
                  isVisible={isVisible}
                />
              </div>

              {/* Label */}
              <p
                className="font-semibold text-base mb-2"
                style={{
                  color: 'rgba(255,255,255,0.85)',
                  letterSpacing: '-0.01em',
                }}
              >
                {stat.label}
              </p>

              {/* Description */}
              <p
                className="text-xs"
                style={{ color: 'rgba(255,255,255,0.35)' }}
              >
                {stat.description}
              </p>

              {/* Bottom accent line */}
              <div
                className="absolute bottom-0 left-1/2 -translate-x-1/2 h-px w-3/4 rounded-full"
                style={{
                  background: `linear-gradient(to right, transparent, ${stat.color}60, transparent)`,
                }}
              />
            </div>
          ))}
        </div>

        {/* Marquee logos row */}
        <div className="mt-20">
          <p
            className="text-center text-xs font-mono tracking-widest uppercase mb-8"
            style={{ color: 'rgba(255,255,255,0.25)' }}
          >
            Trusted by leading companies
          </p>
          <div className="marquee-container">
            <div className="marquee-track">
              {[...Array(2)].map((_, setIndex) => (
                <div key={setIndex} className="flex items-center gap-16 pr-16">
                  {[
                    'Luminary Finance',
                    'NeuralMind AI',
                    'Apex Commerce',
                    'VaultPro',
                    'Solstice Brand',
                    'TechCorp',
                    'Nexagen',
                    'DigitalEdge',
                    'Quantum Labs',
                    'FusionWorks',
                  ].map((name) => (
                    <span
                      key={name}
                      className="text-sm font-semibold whitespace-nowrap flex-shrink-0"
                      style={{
                        color: 'rgba(255,255,255,0.2)',
                        fontFamily: '"Clash Display", sans-serif',
                        letterSpacing: '-0.01em',
                      }}
                    >
                      {name}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
