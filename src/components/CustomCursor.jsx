import { useEffect, useRef } from 'react'
import { gsap } from '../animations/scrollAnimations'

// Small ring that follows the mouse with a lag (approximation of the ring seen in the video)
export default function CustomCursor() {
  const ref = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return
    let x = window.innerWidth / 2, y = window.innerHeight / 2
    let cx = x, cy = y
    const onMove = (e) => { x = e.clientX; y = e.clientY }
    const tick = () => {
      cx += (x - cx) * 0.1
      cy += (y - cy) * 0.1
      if (ref.current) ref.current.style.transform = `translate3d(${cx}px, ${cy}px, 0) translate(-50%, -50%)`
    }
    window.addEventListener('mousemove', onMove)
    gsap.ticker.add(tick)
    return () => {
      window.removeEventListener('mousemove', onMove)
      gsap.ticker.remove(tick)
    }
  }, [])

  return <div ref={ref} className="cursor" aria-hidden="true" />
}