import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function LoadingScreen() {
  const containerRef = useRef()
  const logoRef = useRef()
  const progressBarRef = useRef()
  const progressTextRef = useRef()

  useEffect(() => {
    const tl = gsap.timeline()

    // Animate logo in
    tl.fromTo(
      logoRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
      0.3,
    )

    // Animate progress bar fill
    tl.to(
      progressBarRef.current,
      {
        scaleX: 1,
        duration: 2.6,
        ease: 'power2.inOut',
        onUpdate: function () {
          const val = Math.round(this.progress() * 100)
          if (progressTextRef.current) {
            progressTextRef.current.textContent = val + '%'
          }
        },
      },
      0.5,
    )

    // Slide out
    tl.to(
      containerRef.current,
      {
        yPercent: -100,
        duration: 1,
        ease: 'power4.inOut',
      },
      '-=0.1',
    )

    return () => tl.kill()
  }, [])

  return (
    <div
      ref={containerRef}
      className="loading-screen flex flex-col items-center justify-center gap-12"
      style={{ zIndex: 99997 }}
    >
      {/* Background gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(59,130,246,0.08) 0%, transparent 70%)',
        }}
      />

      {/* Logo */}
      <div ref={logoRef} className="flex flex-col items-center gap-3 opacity-0">
        {/* Logo mark */}
        <div className="relative w-16 h-16 mb-2">
          <div
            className="absolute inset-0 rounded-xl"
            style={{
              background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
              animation: 'glowPulse 2s ease-in-out infinite',
            }}
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
              <path
                d="M16 4L28 10V22L16 28L4 22V10L16 4Z"
                stroke="white"
                strokeWidth="1.5"
                fill="none"
              />
              <path
                d="M16 4L16 28M4 10L28 22M28 10L4 22"
                stroke="rgba(255,255,255,0.4)"
                strokeWidth="1"
              />
            </svg>
          </div>
        </div>
        <h1
          className="font-display text-3xl font-bold tracking-tight"
          style={{
            fontFamily: '"Clash Display", sans-serif',
            letterSpacing: '-0.02em',
          }}
        >
          NEXUS
        </h1>
        <p
          className="text-xs tracking-[0.2em] uppercase font-mono"
          style={{ color: 'rgba(255,255,255,0.4)' }}
        >
          Digital Agency
        </p>
      </div>

      {/* Progress */}
      <div className="flex flex-col items-center gap-4 w-64">
        {/* Bar */}
        <div
          className="w-full h-px overflow-hidden"
          style={{ background: 'rgba(255,255,255,0.1)' }}
        >
          <div
            ref={progressBarRef}
            className="h-full origin-left"
            style={{
              background:
                'linear-gradient(to right, #3b82f6, #8b5cf6, #06b6d4)',
              transform: 'scaleX(0)',
              boxShadow: '0 0 10px rgba(59,130,246,0.6)',
            }}
          />
        </div>
        {/* Percentage */}
        <div className="flex items-center justify-between w-full">
          <span
            className="text-xs font-mono"
            style={{ color: 'rgba(255,255,255,0.3)', letterSpacing: '0.1em' }}
          >
            LOADING
          </span>
          <span
            ref={progressTextRef}
            className="text-xs font-mono tabular-nums"
            style={{ color: 'rgba(255,255,255,0.5)', letterSpacing: '0.1em' }}
          >
            0%
          </span>
        </div>
      </div>

      {/* Scan line effect */}
      <div
        className="absolute left-0 w-full h-px pointer-events-none"
        style={{
          background:
            'linear-gradient(to right, transparent, rgba(59,130,246,0.4), transparent)',
          animation: 'scanLine 3s linear infinite',
          top: 0,
        }}
      />
    </div>
  )
}
