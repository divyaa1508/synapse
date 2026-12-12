import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger } from '../animations/scrollAnimations'

// x,y = centre in % of the frame (at mid-scroll), w/h in vw, d = depth (bigger = closer = faster + sharper)
// TODO(reference): some small panels had unreadable labels — left empty on purpose
const PANELS = [
  { x: 62, y: 18, w: 35, h: 24, d: 1.0, t: 'blue',   label: '' },
  { x: 39, y: 76, w: 32, h: 24, d: 1.1, t: 'chrome', label: 'Chrome study' },
  { x: 19, y: 46, w: 13, h: 18, d: 0.7, t: 'red',    label: 'Midsummer' },
  { x: 89, y: 31, w: 19, h: 11, d: 0.7, t: 'green',  label: 'Signal' },
  { x: 8,  y: 91, w: 10, h: 10, d: 0.6, t: 'amber',  label: 'Ember' },
  { x: 92, y: 64, w: 13, h: 7,  d: 0.5, t: 'violet', label: 'Nova dunes' },
  { x: 73, y: 85, w: 11, h: 8,  d: 0.5, t: 'ring',   label: '' },
  { x: 6,  y: 8,  w: 8,  h: 8,  d: 0.4, t: 'purple', label: '' },
  { x: 35, y: 17, w: 5,  h: 5,  d: 0.3, t: 'teal',   label: '' },
  { x: 95, y: 9,  w: 7,  h: 11, d: 0.6, t: 'purple', label: 'Field' },
  { x: 52, y: 112, w: 4, h: 4,  d: 1.3, t: 'gray',   label: '' },
]

export default function ArchiveSection() {
  const root = useRef(null)
  const panels = useRef([])
  const tiles = useRef([])

  useEffect(() => {
    const ctx = gsap.context(() => {
      panels.current.forEach((el) => gsap.set(el, { xPercent: -50, yPercent: -50 }))

      // vertical parallax: closer panels travel further
      const render = (p) => {
        const H = root.current.clientHeight
        panels.current.forEach((el, i) => {
          gsap.set(el, { y: (0.45 - p) * H * 2.3 * PANELS[i].d })
        })
      }
      render(0)

      ScrollTrigger.create({
        id: 'archive', trigger: root.current, start: 'top top', end: '+=240%', pin: true,
        onUpdate: (s) => render(s.progress), onRefresh: (s) => render(s.progress),
      })

      gsap.fromTo('.arc__head', { opacity: 0, y: 40 }, {
        opacity: 1, y: 0, ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top 75%', end: 'top 20%', scrub: true },
      })
    }, root)

    // mouse parallax (separate layer -> no conflict with the scroll transform)
    const onMove = (e) => {
      const mx = e.clientX / window.innerWidth - 0.5
      const my = e.clientY / window.innerHeight - 0.5
      tiles.current.forEach((el, i) => {
        const d = PANELS[i].d
        gsap.to(el, { x: mx * -40 * d, y: my * -24 * d, duration: 0.9, ease: 'power3.out', overwrite: 'auto' })
      })
    }
    window.addEventListener('mousemove', onMove)

    return () => {
      window.removeEventListener('mousemove', onMove)
      ctx.revert()
    }
  }, [])

  return (
    <section ref={root} id="archive" className="arc" data-section="archive" data-nav-theme="dark">
      {PANELS.map((p, i) => (
        <div
          key={i} ref={(el) => (panels.current[i] = el)} className="arc__panel"
          style={{ left: `${p.x}%`, top: `${p.y}%`, width: `${p.w}vw`, height: `${p.h}vw`, zIndex: Math.round(p.d * 10), '--b': `${((1.2 - p.d) * 2.2).toFixed(1)}px` }}
        >
          <div ref={(el) => (tiles.current[i] = el)} className={`arc__tile arc__tile--${p.t}`}>
            {p.label && <span>{p.label}</span>}
          </div>
        </div>
      ))}

      <div className="arc__head">
        <h2>A library that keeps growing</h2>
        <p>Prompts, templates and scenes contributed by the studio and the community.</p>
      </div>
    </section>
  )
}