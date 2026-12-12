import { useEffect, useRef } from 'react'
import Button from '../components/Button'
import FloatingCards from '../components/FloatingCards'
import { gsap, ScrollTrigger } from '../animations/scrollAnimations'
import { clamp, pinEnd } from '../animations/gsapAnimations'
import { CARDS } from '../data/cards'

const STEP = 46 // degrees between neighbouring cards on the ring

export default function ProductShowcase() {
  const root = useRef(null)
  const track = useRef(null)
  const designWord = useRef(null)
  const cardRefs = useRef([])

  useEffect(() => {
    const n = CARDS.length

    const render = (p) => {
      const first = cardRefs.current[0]
      if (!first) return
      const idx = p * (n - 1)           // which card is in the centre (0 → n-1)
      const R = first.offsetWidth * 1.4 // ring radius

      cardRefs.current.forEach((el, i) => {
        // wrap offset into [-n/2, n/2) so the ring loops (Ops sits left of Live, etc.)
        let o = i - idx
        o = ((((o + n / 2) % n) + n) % n) - n / 2
        const a = Math.abs(o)
        const th = o * STEP
        const rad = (th * Math.PI) / 180

        gsap.set(el, {
          x: Math.sin(rad) * R,
          z: Math.cos(rad) * R - R,    // side cards curve away from the viewer
          rotationY: th,                // outward facing, like a cylinder
          rotationZ: -Math.sin(rad) * 3,
          scale: 1.08,
          opacity: clamp(1 - Math.max(a - 1.7, 0) * 1.6, 0, 1),
          zIndex: 100 - Math.round(a * 10),
        })
      })

      // marquee text: "Design" starts at 28% of the screen and drifts left
      const vw = window.innerWidth
      gsap.set(track.current, { x: vw * 0.28 - designWord.current.offsetLeft - p * vw * 0.4 })
    }

    const ctx = gsap.context(() => {
      render(0)
      ScrollTrigger.create({
        id: 'showcase',
        trigger: root.current,
        start: 'top top',
        end: pinEnd('+=350%', '+=260%'),
        pin: true,
        invalidateOnRefresh: true,
        onUpdate: (self) => render(self.progress),
        onRefresh: (self) => render(self.progress),
      })
    }, root)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={root} id="surfaces" className="showcase" data-section="surfaces" data-nav-theme="light">
      <div className="showcase__frame">
        <div className="showcase__marquee" aria-hidden="true">
          <div ref={track} className="showcase__track">
            <span>Speed without compromise —</span>
            <span ref={designWord}>Design that ships —</span>
            <span>Speed without compromise —</span>
            <span>Design that ships —</span>
          </div>
        </div>

        <div className="stage">
          <FloatingCards registerRef={(el, i) => (cardRefs.current[i] = el)} />
        </div>

        <div className="showcase__cta">
          <Button variant="dark">Explore the collection</Button>
        </div>
      </div>
    </section>
  )
}