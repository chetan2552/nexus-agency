import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const services = [
  {
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path d="M8 21h8M12 17v4" />
      </svg>
    ),
    title: 'Website Development',
    description:
      'High-performance, pixel-perfect websites built for speed, conversion, and lasting impressions.',
    tags: ['React', 'Next.js', 'Three.js', 'GSAP'],
    color: '#3b82f6',
    gradient:
      'linear-gradient(135deg, rgba(59,130,246,0.15), rgba(59,130,246,0.05))',
    border: 'rgba(59,130,246,0.25)',
  },
  {
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <circle cx="12" cy="12" r="10" />
        <path d="M12 8v4l3 3" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
    title: 'UI/UX Design',
    description:
      'Research-driven design systems and interfaces that balance beauty with seamless usability.',
    tags: ['Figma', 'Prototyping', 'Design Systems'],
    color: '#8b5cf6',
    gradient:
      'linear-gradient(135deg, rgba(139,92,246,0.15), rgba(139,92,246,0.05))',
    border: 'rgba(139,92,246,0.25)',
  },
  {
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d="M12 2a5 5 0 0 1 5 5v3a5 5 0 0 1-10 0V7a5 5 0 0 1 5-5z" />
        <path d="M12 14v3M8 17h8M9 17c0 2.2 1.3 4 3 4s3-1.8 3-4" />
      </svg>
    ),
    title: 'AI Integration',
    description:
      'Intelligent features and AI-powered experiences woven seamlessly into your digital product.',
    tags: ['LLMs', 'GPT-4', 'ML Models', 'APIs'],
    color: '#06b6d4',
    gradient:
      'linear-gradient(135deg, rgba(6,182,212,0.15), rgba(6,182,212,0.05))',
    border: 'rgba(6,182,212,0.25)',
  },
  {
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d="M3 3h18v18H3z" rx="2" />
        <path d="M3 9h18M9 21V9" />
      </svg>
    ),
    title: 'SaaS Development',
    description:
      'Scalable, revenue-generating SaaS platforms built with modern infrastructure from day one.',
    tags: ['Full-Stack', 'Auth', 'Billing', 'APIs'],
    color: '#a855f7',
    gradient:
      'linear-gradient(135deg, rgba(168,85,247,0.15), rgba(168,85,247,0.05))',
    border: 'rgba(168,85,247,0.25)',
  },
  {
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d="M12 2L2 7l10 5 10-5-10-5z" />
        <path d="M2 17l10 5 10-5M2 12l10 5 10-5" />
      </svg>
    ),
    title: 'Brand Identity',
    description:
      'Complete visual identities that communicate authority, build trust, and define markets.',
    tags: ['Logo', 'Typography', 'Brand Guide', 'Assets'],
    color: '#f59e0b',
    gradient:
      'linear-gradient(135deg, rgba(245,158,11,0.12), rgba(245,158,11,0.04))',
    border: 'rgba(245,158,11,0.2)',
  },
  {
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d="M15 10l4.553-2.069A1 1 0 0 1 21 8.845v6.31a1 1 0 0 1-1.447.894L15 14" />
        <rect x="1" y="6" width="14" height="12" rx="2" />
      </svg>
    ),
    title: 'Motion Design',
    description:
      'Cinematic animations, micro-interactions, and motion systems that elevate every product.',
    tags: ['After Effects', 'Lottie', 'GSAP', '3D'],
    color: '#ec4899',
    gradient:
      'linear-gradient(135deg, rgba(236,72,153,0.12), rgba(236,72,153,0.04))',
    border: 'rgba(236,72,153,0.2)',
  },
  {
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d="M12 20h9M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
      </svg>
    ),
    title: 'Automation Solutions',
    description:
      'Workflow automation and integrations that save time, cut costs, and scale your operations.',
    tags: ['Zapier', 'Make', 'n8n', 'Custom'],
    color: '#10b981',
    gradient:
      'linear-gradient(135deg, rgba(16,185,129,0.12), rgba(16,185,129,0.04))',
    border: 'rgba(16,185,129,0.2)',
  },
]

function ServiceCard({ service, index }) {
  const cardRef = useRef()
  const glowRef = useRef()
  const [isHovered, setIsHovered] = useState(false)

  const handleMouseMove = (e) => {
    if (!cardRef.current || !glowRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    glowRef.current.style.left = `${x}px`
    glowRef.current.style.top = `${y}px`

    // 3D tilt
    const centerX = rect.width / 2
    const centerY = rect.height / 2
    const rotateX = (y - centerY) / 20
    const rotateY = (centerX - x) / 20
    cardRef.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`
  }

  const handleMouseLeave = () => {
    if (!cardRef.current) return
    setIsHovered(false)
    cardRef.current.style.transform =
      'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)'
    cardRef.current.style.transition = 'transform 0.5s ease'
  }

  const handleMouseEnter = () => {
    setIsHovered(true)
    if (cardRef.current) {
      cardRef.current.style.transition = 'none'
    }
  }

  useEffect(() => {
    gsap.fromTo(
      cardRef.current,
      { opacity: 0, y: 40, scale: 0.96 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.7,
        ease: 'power3.out',
        delay: index * 0.07,
        scrollTrigger: { trigger: cardRef.current, start: 'top 85%' },
      },
    )
  }, [index])

  return (
    <div
      ref={cardRef}
      className="relative p-6 rounded-2xl transition-all duration-500 opacity-0 overflow-hidden"
      style={{
        background: isHovered ? service.gradient : 'rgba(255,255,255,0.03)',
        border: `1px solid ${isHovered ? service.border : 'rgba(255,255,255,0.07)'}`,
        willChange: 'transform',
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Mouse follow glow */}
      <div
        ref={glowRef}
        className="absolute w-40 h-40 -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none transition-opacity duration-300"
        style={{
          background: `radial-gradient(circle, ${service.color}22 0%, transparent 70%)`,
          opacity: isHovered ? 1 : 0,
        }}
      />

      {/* Icon */}
      <div
        className="icon-container mb-5"
        style={{
          background: isHovered
            ? `linear-gradient(135deg, ${service.color}25, ${service.color}10)`
            : 'rgba(255,255,255,0.05)',
          border: `1px solid ${isHovered ? service.border : 'rgba(255,255,255,0.06)'}`,
          color: isHovered ? service.color : 'rgba(255,255,255,0.6)',
          transition: 'all 0.4s ease',
        }}
      >
        {service.icon}
      </div>

      {/* Title */}
      <h3
        className="font-semibold text-lg mb-3 transition-colors duration-300"
        style={{
          fontFamily: '"Clash Display", sans-serif',
          color: isHovered ? 'white' : 'rgba(255,255,255,0.9)',
          letterSpacing: '-0.01em',
        }}
      >
        {service.title}
      </h3>

      {/* Description */}
      <p
        className="text-sm leading-relaxed mb-5"
        style={{ color: 'rgba(255,255,255,0.5)' }}
      >
        {service.description}
      </p>

      {/* Tags */}
      <div className="flex flex-wrap gap-2">
        {service.tags.map((tag) => (
          <span
            key={tag}
            className="text-xs px-2.5 py-1 rounded-full font-medium transition-all duration-300"
            style={{
              background: isHovered
                ? `${service.color}18`
                : 'rgba(255,255,255,0.04)',
              color: isHovered ? service.color : 'rgba(255,255,255,0.35)',
              border: `1px solid ${isHovered ? `${service.color}30` : 'rgba(255,255,255,0.06)'}`,
            }}
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Arrow indicator */}
      <div
        className="absolute top-6 right-6 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300"
        style={{
          background: isHovered ? service.color : 'transparent',
          opacity: isHovered ? 1 : 0,
          transform: isHovered ? 'scale(1)' : 'scale(0.5)',
        }}
      >
        <svg
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill="none"
          stroke="white"
          strokeWidth="2.5"
        >
          <path d="M7 17L17 7M17 7H7M17 7V17" />
        </svg>
      </div>
    </div>
  )
}

export default function Services() {
  const sectionRef = useRef()
  const labelRef = useRef()
  const headingRef = useRef()
  const subRef = useRef()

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

      const lines = headingRef.current?.querySelectorAll('.svc-line')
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

      gsap.fromTo(
        subRef.current,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          scrollTrigger: { trigger: subRef.current, start: 'top 85%' },
        },
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="services"
      ref={sectionRef}
      className="section-padding relative overflow-hidden"
    >
      {/* Background */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 70% 50%, rgba(139,92,246,0.06) 0%, transparent 60%)',
        }}
      />

      <div className="container-xl">
        {/* Header */}
        <div className="text-center mb-16">
          <div
            ref={labelRef}
            className="section-label justify-center mb-6 opacity-0"
          >
            What We Build
          </div>
          <h2
            ref={headingRef}
            className="font-display mb-6"
            style={{
              fontFamily: '"Clash Display", sans-serif',
              fontSize: 'clamp(2rem, 4vw, 3.5rem)',
              fontWeight: 700,
              lineHeight: 1.1,
              letterSpacing: '-0.025em',
            }}
          >
            {['Services that', 'move businesses forward.'].map((line, i) => (
              <span key={i} className="overflow-clip block">
                <span className="svc-line block opacity-0">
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
          <p
            ref={subRef}
            className="max-w-xl mx-auto opacity-0"
            style={{
              color: 'rgba(255,255,255,0.5)',
              fontSize: '1.05rem',
              lineHeight: 1.7,
            }}
          >
            End-to-end digital services engineered to accelerate growth,
            increase brand value, and create lasting competitive advantages.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {services.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
