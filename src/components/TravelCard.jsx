import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger } from '../animations/scrollAnimations'
import { Card } from './FloatingCards'
import { CARDS } from '../data/cards'

export default function TravelCard() {
  const wrapRef = useRef(null)  // driven by the scroll timeline (position, scale, rotation)
  const innerRef = useRef(null) // driven by idle float + mouse tilt

  useEffect(() => {
    const wrap = wrapRef.current
    const inner = innerRef.current
    const hero = document.querySelector('.hero')
    const slot = document.querySelector('.hero__slot')
    const liveInStage = () => document.querySelector('.stage .scard--live')

    let P = 0
    let mx = 0, my = 0, cmx = 0, cmy = 0

    // swap between the travelling card and the showcase's own first card (same size/position)
    const setLanded = (landed) => {
      wrap.style.visibility = landed ? 'hidden' : 'visible'
      const el = liveInStage()
      if (el) el.style.visibility = landed ? 'visible' : 'hidden'
    }

    // hero slot centre, measured relative to the hero (stays correct while hero is pinned/scrolling)
    const slotInfo = () => {
      const s = slot.getBoundingClientRect()
      const h = hero.getBoundingClientRect()
      return { x: s.left - h.left + s.width / 2, y: s.top - h.top + s.height / 2, w: s.width }
    }
    const vw = () => window.innerWidth
    const vh = () => window.innerHeight

    const ctx = gsap.context(() => {
      gsap.set([wrap, inner], { transformPerspective: 1200 })
      gsap.from(inner, { opacity: 0, duration: 1.2, delay: 0.5 })

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          id: 'travel',
          start: 0,
          end: () => ScrollTrigger.getById('showcase').start, // showcase pin start = landing
          scrub: true,
          invalidateOnRefresh: true,
          onUpdate: (self) => { P = self.progress },
          onLeave: () => setLanded(true),
          onEnterBack: () => setLanded(false),
        },
      })

      // Phase 1 (hero pinned): card slides down + towards centre, straightens
      tl.fromTo(
        wrap,
        {
          x: () => slotInfo().x - vw() / 2,
          y: () => slotInfo().y - vh() / 2,
          scale: () => slotInfo().w / wrap.offsetWidth,
          rotationY: -6, rotationX: 3, rotationZ: 1.5, // the video card is only slightly tilted
        },
        {
          x: () => vw() * 0.17,
          y: () => vh() * 0.18 + wrap.offsetHeight * 0.55,
          scale: 1.1, rotationY: -2, rotationX: 1, rotationZ: 0,
          duration: 0.5, ease: 'power1.inOut',
        }
      )
        // Phase 2 (hero scrolls away): card rises to the centre of the showcase
        .to(wrap, {
          x: 0, y: 0, scale: 1.08, rotationY: 0, rotationX: 0,
          duration: 0.5, ease: 'power2.out',
        })

      setLanded(tl.scrollTrigger.progress >= 1)
    })

    // idle float + mouse tilt (fades out as the card travels)
    const onMove = (e) => {
      mx = e.clientX / window.innerWidth - 0.5
      my = e.clientY / window.innerHeight - 0.5
    }
    const tick = (t) => {
      cmx += (mx - cmx) * 0.08
      cmy += (my - cmy) * 0.08
      const k = Math.max(0, 1 - P * 2.2)
      gsap.set(inner, {
        y: Math.sin(t * 1.1) * 9 * k,
        rotationY: cmx * 6 * k,
        rotationX: -cmy * 5 * k,
      })
    }
    window.addEventListener('mousemove', onMove)
    gsap.ticker.add(tick)

    document.fonts?.ready.then(() => ScrollTrigger.refresh())

    return () => {
      window.removeEventListener('mousemove', onMove)
      gsap.ticker.remove(tick)
      ctx.revert()
    }
  }, [])

  return (
    <div ref={wrapRef} className="travel" aria-hidden="true">
      <div ref={innerRef} className="travel__inner">
        <Card card={CARDS[0]} />
      </div>
    </div>
  )
}