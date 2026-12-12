import { useEffect, useRef } from 'react'
import ThreeDObject from '../components/ThreeDObject'
import useInView from '../hooks/useInView'
import { gsap } from '../animations/scrollAnimations'
import { pinEnd } from '../animations/gsapAnimations'

const STATS = [
  ['42ms', 'Median loop'],
  ['160k', 'Points on screen'],
  ['1', 'Model, every surface'],
]

const WORDS = ['.beyond__title', '.beyond__limit']

export default function BeyondSection() {
  const root = useRef(null)
  const state = useRef({ enter: 0, pin: 0 })
  const inView = useInView(root)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1) entering: the two big words trail the frame a little (~9vh) and settle just after it locks
      gsap
        .timeline({
          scrollTrigger: {
            trigger: root.current, start: 'top 70%', end: 'top -20%', scrub: 0.4,
            onUpdate: (s) => { state.current.enter = s.progress },
          },
        })
        .fromTo(WORDS, { y: 0 }, { y: () => window.innerHeight * 0.09, ease: 'none', duration: 0.78 })
        .to(WORDS, { y: 0, ease: 'power2.out', duration: 0.22 })

      // 2) pinned timeline (0 -> 1), mapped from the video (pin starts ~3.97s, ends ~5.77s):
      //    0.06-0.16 star appears | 0.15-0.22 copy blurs in | 0.52-0.62 stats | 0.66-0.85 text fades
      //    0.85-0.98 star explodes (exponential zoom) | 0.97-1.0 white
      gsap
        .timeline({
          scrollTrigger: {
            id: 'beyond', trigger: root.current, start: 'top top',
            end: pinEnd('+=300%', '+=220%'), pin: true, scrub: 0.4, invalidateOnRefresh: true,
            onUpdate: (s) => { state.current.pin = s.progress },
          },
        })
        .to('.beyond__title', { yPercent: -5, ease: 'none', duration: 0.6 }, 0.1)
        .to('.beyond__limit', { yPercent: 6, ease: 'none', duration: 0.6 }, 0.1)
        .fromTo('.beyond__copy p',
          { opacity: 0, filter: 'blur(8px)' },
          { opacity: 1, filter: 'blur(0px)', stagger: 0.02, duration: 0.07, ease: 'power2.out' }, 0.15)
        .fromTo('.beyond__stat',
          { opacity: 0, x: 24, filter: 'blur(8px)' },
          { opacity: 1, x: 0, filter: 'blur(0px)', stagger: 0.03, duration: 0.08, ease: 'power2.out' }, 0.52)
        .to(WORDS, { opacity: 0, filter: 'blur(6px)', duration: 0.19, ease: 'none' }, 0.66)
        .to('.beyond__copy', { opacity: 0, filter: 'blur(6px)', duration: 0.17, ease: 'none' }, 0.68)
        .to('.beyond__flash', { opacity: 1, duration: 0.03, ease: 'none' }, 0.97)
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={root} id="neural" className="beyond" data-section="neural" data-nav-theme="dark">
      <div className="beyond__bg" aria-hidden="true">
        <span className="beyond__grid" />
        <span className="beyond__bloom" />
      </div>

      <h2 className="beyond__title">Beyond</h2>
      <h2 className="beyond__limit">every limit</h2>

      <div className="beyond__copy">
        <p>
          Synapse is a neural engine that turns intent into action — anticipating the next move
          before it is asked for, across every device already in the room.
        </p>
        <p>
          One model, every surface: wearable, ambient and edge. No ceilings, no limits — just
          intelligence that keeps pace with the way you think.
        </p>
      </div>

      <ul className="beyond__stats">
        {STATS.map(([value, label]) => (
          <li key={label} className="beyond__stat">
            <strong>{value}</strong>
            <span>{label}</span>
          </li>
        ))}
      </ul>

      {/* the star is drawn ABOVE the stats (it slowly covers them while it zooms) */}
      <div className="beyond__canvas">
        <ThreeDObject variant="star" stateRef={state} active={inView} />
      </div>

      <span className="beyond__flash" aria-hidden="true" />
    </section>
  )
}