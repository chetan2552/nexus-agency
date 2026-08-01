import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const projects = [
  {
    number: '01',
    title: 'Luminary Finance',
    category: 'SaaS Platform',
    description:
      'Next-generation fintech dashboard for high-net-worth portfolio management with AI insights.',
    tags: ['React', 'AI', 'Finance'],
    color: '#3b82f6',
    accent: 'rgba(59,130,246,0.15)',
    gradient: 'linear-gradient(135deg, #0d1f3c, #1e3a5f)',
  },
  {
    number: '02',
    title: 'Apex Commerce',
    category: 'E-Commerce',
    description:
      'Immersive luxury retail experience with 3D product visualization and frictionless checkout.',
    tags: ['Next.js', '3D', 'Commerce'],
    color: '#8b5cf6',
    accent: 'rgba(139,92,246,0.15)',
    gradient: 'linear-gradient(135deg, #1a0d3c, #2d1a5f)',
  },
  {
    number: '03',
    title: 'NeuralMind AI',
    category: 'AI Product',
    description:
      'Enterprise AI copilot for knowledge management, reducing research time by 80%.',
    tags: ['LLM', 'API', 'Enterprise'],
    color: '#06b6d4',
    accent: 'rgba(6,182,212,0.15)',
    gradient: 'linear-gradient(135deg, #0d2a33, #0e3d4a)',
  },
  {
    number: '04',
    title: 'Solstice Brand',
    category: 'Brand Identity',
    description:
      'Complete visual rebrand for a $200M lifestyle company entering premium market segments.',
    tags: ['Branding', 'Design', 'Motion'],
    color: '#f59e0b',
    accent: 'rgba(245,158,11,0.12)',
    gradient: 'linear-gradient(135deg, #2a1d08, #3d2b0a)',
  },
  {
    number: '05',
    title: 'VaultPro Security',
    category: 'Web Application',
    description:
      'Zero-trust security platform with real-time threat intelligence and automated response.',
    tags: ['Security', 'Dashboard', 'API'],
    color: '#10b981',
    accent: 'rgba(16,185,129,0.12)',
    gradient: 'linear-gradient(135deg, #0a2a1e, #0f3d2c)',
  },
]

function ProjectCard({ project }) {
  const cardRef = useRef()
  const overlayRef = useRef()
  const contentRef = useRef()

  const handleMouseMove = (e) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width
    const y = (e.clientY - rect.top) / rect.height
    const rotateX = (y - 0.5) * 10
    const rotateY = (0.5 - x) * 10
    cardRef.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px) scale(1.01)`
  }

  const handleMouseLeave = () => {
    if (!cardRef.current) return
    cardRef.current.style.transform =
      'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px) scale(1)'
    cardRef.current.style.transition =
      'transform 0.6s cubic-bezier(0.16,1,0.3,1)'
  }

  const handleMouseEnter = () => {
    if (!cardRef.current) return
    cardRef.current.style.transition = 'none'
    gsap.to(overlayRef.current, { opacity: 1, duration: 0.3 })
    gsap.to(contentRef.current, { y: -6, duration: 0.3 })
  }

  const handleMouseLeaveCard = () => {
    handleMouseLeave()
    gsap.to(overlayRef.current, { opacity: 0, duration: 0.3 })
    gsap.to(contentRef.current, { y: 0, duration: 0.4 })
  }

  return (
    <div
      ref={cardRef}
      className="flex-shrink-0 relative rounded-2xl overflow-hidden"
      style={{
        width: 'min(400px, 85vw)',
        height: '520px',
        background: project.gradient,
        border: '1px solid rgba(255,255,255,0.06)',
        cursor: 'pointer',
        willChange: 'transform',
        transition: 'transform 0.6s cubic-bezier(0.16,1,0.3,1)',
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeaveCard}
    >
      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse at 30% 20%, ${project.accent} 0%, transparent 60%)`,
        }}
      />

      {/* Hover overlay */}
      <div
        ref={overlayRef}
        className="absolute inset-0 pointer-events-none opacity-0"
        style={{
          background: `radial-gradient(ellipse at center, ${project.color}18 0%, transparent 70%)`,
        }}
      />

      {/* Grid texture */}
      <div
        className="absolute inset-0 pointer-events-none opacity-10"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
        }}
      />

      {/* Abstract visual element */}
      <div className="absolute top-12 right-8 opacity-20">
        <svg width="160" height="160" viewBox="0 0 160 160" fill="none">
          <circle
            cx="80"
            cy="80"
            r="70"
            stroke={project.color}
            strokeWidth="1"
            strokeDasharray="4 6"
          />
          <circle
            cx="80"
            cy="80"
            r="50"
            stroke={project.color}
            strokeWidth="0.5"
          />
          <circle
            cx="80"
            cy="80"
            r="30"
            stroke={project.color}
            strokeWidth="1.5"
          />
          <line
            x1="80"
            y1="10"
            x2="80"
            y2="150"
            stroke={project.color}
            strokeWidth="0.5"
          />
          <line
            x1="10"
            y1="80"
            x2="150"
            y2="80"
            stroke={project.color}
            strokeWidth="0.5"
          />
        </svg>
      </div>

      {/* Content */}
      <div
        ref={contentRef}
        className="absolute inset-0 p-8 flex flex-col justify-between"
      >
        {/* Top */}
        <div className="flex items-start justify-between">
          <span
            className="text-5xl font-bold opacity-15"
            style={{
              fontFamily: '"Clash Display", sans-serif',
              color: project.color,
            }}
          >
            {project.number}
          </span>
          <span
            className="text-xs px-3 py-1.5 rounded-full font-medium"
            style={{
              background: `${project.color}20`,
              border: `1px solid ${project.color}35`,
              color: project.color,
              letterSpacing: '0.05em',
            }}
          >
            {project.category}
          </span>
        </div>

        {/* Bottom */}
        <div>
          <h3
            className="text-2xl font-bold mb-3"
            style={{
              fontFamily: '"Clash Display", sans-serif',
              letterSpacing: '-0.02em',
              color: 'rgba(255,255,255,0.95)',
            }}
          >
            {project.title}
          </h3>
          <p
            className="text-sm leading-relaxed mb-6"
            style={{ color: 'rgba(255,255,255,0.5)' }}
          >
            {project.description}
          </p>

          <div className="flex items-center justify-between">
            <div className="flex gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs px-2.5 py-1 rounded-full"
                  style={{
                    background: 'rgba(255,255,255,0.06)',
                    color: 'rgba(255,255,255,0.5)',
                    border: '1px solid rgba(255,255,255,0.08)',
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center"
              style={{ background: project.color }}
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="white"
                strokeWidth="2.5"
              >
                <path d="M7 17L17 7M17 7H7M17 7V17" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Portfolio() {
  const sectionRef = useRef()
  const labelRef = useRef()
  const headingRef = useRef()
  const trackRef = useRef()
  const wrapperRef = useRef()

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

      const lines = headingRef.current?.querySelectorAll('.port-line')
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

      // Horizontal scroll
      if (trackRef.current && wrapperRef.current) {
        const trackWidth = trackRef.current.scrollWidth
        const viewportWidth = window.innerWidth

        gsap.to(trackRef.current, {
          x: -(trackWidth - viewportWidth + 80),
          ease: 'none',
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: 'top top',
            end: `+=${trackWidth}`,
            scrub: 1,
            pin: true,
            anticipatePin: 1,
          },
        })
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="portfolio"
      ref={sectionRef}
      className="relative overflow-hidden"
    >
      {/* Background */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 0%, rgba(59,130,246,0.05) 0%, transparent 60%)',
        }}
      />

      {/* Header — outside pin wrapper */}
      <div className="container-xl pt-24 pb-12">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <div ref={labelRef} className="section-label mb-6 opacity-0">
              Selected Work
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
              {['Projects that', 'define industries.'].map((line, i) => (
                <span key={i} className="overflow-clip block">
                  <span className="port-line block opacity-0">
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
          <a
            href="#cta"
            className="self-start md:self-end flex items-center gap-2 text-sm font-semibold pb-1"
            style={{
              color: 'rgba(255,255,255,0.6)',
              borderBottom: '1px solid rgba(255,255,255,0.2)',
              transition: 'color 0.3s',
            }}
          >
            View all projects
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>

      {/* Pinned horizontal scroll */}
      <div ref={wrapperRef} className="horizontal-scroll-container">
        <div className="flex items-center" style={{ height: '100vh' }}>
          <div
            ref={trackRef}
            className="flex gap-6 pl-[5vw]"
            style={{ paddingRight: '5vw' }}
          >
            {projects.map((project, i) => (
              <ProjectCard key={project.title} project={project} index={i} />
            ))}
          </div>
        </div>
      </div>

      {/* Bottom spacer */}
      <div className="pb-12" />
    </section>
  )
}
