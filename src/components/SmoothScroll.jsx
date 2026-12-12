import { useEffect } from 'react'
import Lenis from 'lenis'
import { gsap, ScrollTrigger } from '../animations/scrollAnimations'
import { reverseToTop } from '../animations/reverseScroll'

const OVERSCROLL_RETURN = true // set false to disable "scroll past footer -> go back to top"

export default function SmoothScroll({ children }) {
  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
    window.scrollTo(0, 0)

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: !reduce,
      syncTouch: false, // keep native touch scrolling on phones (smoother + no jank)
    })
    window.__lenis = lenis

    // Lenis drives ScrollTrigger, GSAP ticker drives Lenis (single animation loop)
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (time) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    ScrollTrigger.config({ ignoreMobileResize: true }) // phone address bar must not re-trigger layout

    // refresh ScrollTrigger after any layout change (fonts, images, resize, rotation)
    let timer
    const refresh = () => {
      clearTimeout(timer)
      timer = setTimeout(() => ScrollTrigger.refresh(), 200)
    }
    const ro = new ResizeObserver(refresh)
    ro.observe(document.body)
    window.addEventListener('load', refresh)
    window.addEventListener('orientationchange', refresh)
    document.fonts?.ready.then(refresh)

    // --- overscroll at the footer -> page-by-page return to the header ---
    let acc = 0, lastWheel = 0, touchY = 0, fired = false
    const atBottom = () => lenis.scroll >= lenis.limit - 4

    const onWheel = (e) => {
      if (!OVERSCROLL_RETURN) return
      const now = performance.now()
      if (now - lastWheel > 900) acc = 0
      lastWheel = now
      if (atBottom() && e.deltaY > 0) {
        acc += e.deltaY
        if (acc > 700) { acc = 0; reverseToTop() }
      } else acc = 0
    }
    const onTouchStart = (e) => { touchY = e.touches[0].clientY; fired = false }
    const onTouchMove = (e) => {
      if (!OVERSCROLL_RETURN || fired) return
      if (atBottom() && touchY - e.touches[0].clientY > 140) { fired = true; reverseToTop() }
    }
    window.addEventListener('wheel', onWheel, { passive: true })
    window.addEventListener('touchstart', onTouchStart, { passive: true })
    window.addEventListener('touchmove', onTouchMove, { passive: true })

    return () => {
      clearTimeout(timer)
      ro.disconnect()
      window.removeEventListener('load', refresh)
      window.removeEventListener('orientationchange', refresh)
      window.removeEventListener('wheel', onWheel)
      window.removeEventListener('touchstart', onTouchStart)
      window.removeEventListener('touchmove', onTouchMove)
      gsap.ticker.remove(tick)
      lenis.destroy()
      delete window.__lenis
    }
  }, [])

  return children
}