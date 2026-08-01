import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function CustomCursor() {
  const outerRef = useRef()
  const innerRef = useRef()
  const mouse = useRef({ x: 0, y: 0 })
  const pos = useRef({ x: 0, y: 0 })

  useEffect(() => {
    // Only show on desktop
    if (window.innerWidth < 768) return

    const onMove = (e) => {
      mouse.current.x = e.clientX
      mouse.current.y = e.clientY

      // Inner cursor snaps instantly
      gsap.set(innerRef.current, { x: e.clientX, y: e.clientY })
    }

    const onEnter = () => {
      gsap.to(outerRef.current, {
        width: 56,
        height: 56,
        borderColor: 'rgba(59,130,246,0.7)',
        backgroundColor: 'rgba(59,130,246,0.08)',
        duration: 0.3,
        ease: 'power2.out',
      })
      gsap.to(innerRef.current, {
        scale: 0.5,
        duration: 0.3,
      })
    }

    const onLeave = () => {
      gsap.to(outerRef.current, {
        width: 40,
        height: 40,
        borderColor: 'rgba(255,255,255,0.35)',
        backgroundColor: 'transparent',
        duration: 0.3,
        ease: 'power2.out',
      })
      gsap.to(innerRef.current, {
        scale: 1,
        duration: 0.3,
      })
    }

    const onMouseDown = () => {
      gsap.to(outerRef.current, { scale: 0.8, duration: 0.15 })
    }

    const onMouseUp = () => {
      gsap.to(outerRef.current, {
        scale: 1,
        duration: 0.3,
        ease: 'elastic.out(1, 0.5)',
      })
    }

    // Smooth outer cursor lag
    const animate = () => {
      pos.current.x += (mouse.current.x - pos.current.x) * 0.1
      pos.current.y += (mouse.current.y - pos.current.y) * 0.1
      gsap.set(outerRef.current, { x: pos.current.x, y: pos.current.y })
      requestAnimationFrame(animate)
    }

    const raf = requestAnimationFrame(animate)

    window.addEventListener('mousemove', onMove)
    window.addEventListener('mousedown', onMouseDown)
    window.addEventListener('mouseup', onMouseUp)

    // Hover state for interactive elements
    const interactives = document.querySelectorAll('a, button, [data-cursor]')
    interactives.forEach((el) => {
      el.addEventListener('mouseenter', onEnter)
      el.addEventListener('mouseleave', onLeave)
    })

    // MutationObserver to handle dynamically added elements
    const observer = new MutationObserver(() => {
      const newInteractives = document.querySelectorAll(
        'a, button, [data-cursor]',
      )
      newInteractives.forEach((el) => {
        el.removeEventListener('mouseenter', onEnter)
        el.removeEventListener('mouseleave', onLeave)
        el.addEventListener('mouseenter', onEnter)
        el.addEventListener('mouseleave', onLeave)
      })
    })

    observer.observe(document.body, { childList: true, subtree: true })

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mousedown', onMouseDown)
      window.removeEventListener('mouseup', onMouseUp)
      observer.disconnect()
    }
  }, [])

  return (
    <>
      <div ref={outerRef} className="cursor-outer" />
      <div ref={innerRef} className="cursor-inner" />
    </>
  )
}
