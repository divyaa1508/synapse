import { useEffect, useRef } from 'react'
import Button from '../components/Button'
import ThreeDObject from '../components/ThreeDObject'
import useInView from '../hooks/useInView'
import { gsap, ScrollTrigger } from '../animations/scrollAnimations'

export default function FinalCTA() {
  const root = useRef(null)
  const state = useRef({ enter: 0, progress: 0 })
  const inView = useInView(root)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // cinematic reveal while the section scrolls in
      gsap
        .timeline({
          scrollTrigger: {
            trigger: root.current, start: 'top 85%', end: 'top 20%', scrub: true,
            onUpdate: (s) => { state.current.enter = s.progress },
          },
        })
        .fromTo('.cta__frame', { clipPath: 'inset(6% 4% round 44px)' }, { clipPath: 'inset(0% 0% round 30px)', ease: 'none' }, 0)
        .fromTo('.cta__line', { yPercent: 110 }, { yPercent: 0, stagger: 0.12, ease: 'power2.out' }, 0)
        .fromTo('.cta__fade', { opacity: 0, y: 30 }, { opacity: 1, y: 0, stagger: 0.1, ease: 'power2.out' }, 0.25)

      // object keeps turning for the whole time the section is on screen
      ScrollTrigger.create({
        trigger: root.current, start: 'top bottom', end: 'bottom top',
        onUpdate: (s) => { state.current.progress = s.progress },
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={root} id="cta" className="cta" data-section="cta" data-nav-theme="dark">
      <div className="cta__frame">
        <span className="cta__floor" aria-hidden="true" />

        <div className="cta__canvas">
          <ThreeDObject variant="shard" stateRef={state} active={inView} />
        </div>

        <div className="cta__content">
          <h2 className="cta__title">
            <span className="cta__mask"><span className="cta__line">Build</span></span>
            <span className="cta__mask"><span className="cta__line">beyond</span></span>
            <span className="cta__mask"><span className="cta__line cta__line--dim">every</span></span>
            <span className="cta__mask"><span className="cta__line cta__line--dim">limit</span></span>
          </h2>
          <p className="cta__fade cta__text">
            Templates, prompts and tooling that think ahead — start shipping faster today.
          </p>
          <div className="cta__fade"><Button variant="light" arrow>Get started</Button></div>
          <p className="cta__fade cta__note">No card required · Free while you evaluate</p>
        </div>
      </div>
    </section>
  )
}