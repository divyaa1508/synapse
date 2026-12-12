import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import Button from '../components/Button'
import { gsap } from '../animations/scrollAnimations'
import { fadeUp, lineReveal } from '../animations/motionVariants'

const AVATARS = [
  ['#b58bff', '#ff7ad9'],
  ['#ff6aa8', '#6d3df0'],
  ['#47b0ff', '#2a2ad8'],
  ['#8be04a', '#1a8f5c'],
  ['#f0a04a', '#7a3a12'],
]

export default function Hero() {
  const root = useRef(null)

  // Hero is pinned for one viewport of scroll: left content shrinks + blurs + fades (as in the video)
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap
        .timeline({
          scrollTrigger: {
            id: 'hero',
            trigger: root.current,
            start: 'top top',
            end: '+=100%',
            pin: true,
            scrub: true,
          },
        })
        .to('.hero__left', {
          scale: 0.55, opacity: 0, filter: 'blur(10px)',
          transformOrigin: '62% 48%', ease: 'power1.in',
        }, 0)
        .to('.hero__caption', { opacity: 0, y: 24, ease: 'none' }, 0)
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={root} id="top" className="hero" data-section="top" data-nav-theme="dark">
      <div className="hero__frame">
        <div className="hero__bg" aria-hidden="true">
          <span className="hero__blob hero__blob--a" />
          <span className="hero__blob hero__blob--b" />
          <span className="hero__floor" />
        </div>

        <div className="hero__inner">
          <div className="hero__left">
            <h1 className="hero__title">
              <span className="hero__mask">
                <motion.span className="hero__line" variants={lineReveal} initial="hidden" animate="show" custom={0}>
                  Systems that
                </motion.span>
              </span>
              <span className="hero__mask">
                <motion.span className="hero__line hero__line--dim" variants={lineReveal} initial="hidden" animate="show" custom={1}>
                  answer first
                </motion.span>
              </span>
            </h1>

            <div className="hero__copy">
              <motion.p variants={fadeUp} initial="hidden" animate="show" custom={1}>
                Turn intent into motion and attention into outcome. One ambient layer that reads
                context across every surface you already own.
              </motion.p>

              <motion.div className="hero__actions" variants={fadeUp} initial="hidden" animate="show" custom={2}>
                <Button variant="glass">See pricing</Button>
                <Button variant="light" arrow>Start building</Button>
              </motion.div>

              <motion.div className="hero__trust" variants={fadeUp} initial="hidden" animate="show" custom={3}>
                <span className="hero__avatars">
                  {AVATARS.map(([a, b], i) => (
                    <i key={i} style={{ background: `linear-gradient(135deg, ${a}, ${b})` }} />
                  ))}
                </span>
                Trusted by 4,000+ product teams
              </motion.div>
            </div>
          </div>

          <div className="hero__side">
            {/* empty slot: the real card is <TravelCard /> (fixed layer) which starts exactly here */}
            <div className="hero__slot">
              <div className="hero__caption">
                <motion.p variants={fadeUp} initial="hidden" animate="show" custom={4}>
                  From ambient sensing to on-device inference — Synapse keeps the whole loop under
                  sixty milliseconds.
                </motion.p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}