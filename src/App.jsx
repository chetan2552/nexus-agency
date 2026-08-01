import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import ScrollToPlugin from 'gsap/ScrollToPlugin'
import Lenis from 'lenis'

import LoadingScreen from './components/LoadingScreen'
import Navigation from './components/Navigation'
import CustomCursor from './components/CustomCursor'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Services from './components/sections/Services'
import Portfolio from './components/sections/Portfolio'
import Process from './components/sections/Process'
import Testimonials from './components/sections/Testimonials'
import Stats from './components/sections/Stats'
import CTA from './components/sections/CTA'
import Footer from './components/sections/Footer'

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin)

export default function App() {
  const [isLoading, setIsLoading] = useState(true)
  const lenisRef = useRef(null)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 3200)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (isLoading) return

    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    })

    lenisRef.current = lenis

    lenis.on('scroll', ScrollTrigger.update)

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000)
    })

    gsap.ticker.lagSmoothing(0)

    return () => {
      lenis.destroy()
      gsap.ticker.remove((time) => lenis.raf(time * 1000))
    }
  }, [isLoading])

  return (
    <div className="bg-bg text-white overflow-x-hidden">
      {isLoading && <LoadingScreen />}
      {!isLoading && (
        <>
          <CustomCursor />
          <Navigation lenis={lenisRef} />
          <main>
            <Hero />
            <About />
            <Services />
            <Portfolio />
            <Process />
            <Testimonials />
            <Stats />
            <CTA />
            <Footer />
          </main>
        </>
      )}
    </div>
  )
}
