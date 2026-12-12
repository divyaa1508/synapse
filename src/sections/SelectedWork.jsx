import { useEffect, useRef } from 'react'
import { ArrowRight } from 'lucide-react'
import { gsap, ScrollTrigger } from '../animations/scrollAnimations'
import { clamp, pinEnd } from '../animations/gsapAnimations'
import WorkCard from '../components/WorkCard'
import { WORK } from '../data/work'

const ease = (t) => t * t * (3 - 2 * t)

// sizes in "vw" (1vw = 1% of the section width), measured from the video
const sizes = () =>
  window.innerWidth <= 820
    ? { big: 76, small: 62, end: 60, gap: 3, padL: 12, padR: 4 }
    : { big: 43, small: 31, end: 30, gap: 2.5, padL: 6.8, padR: 0.3 }

export default function SelectedWork() {
  const root = useRef(null)
  const track = useRef(null)

  useEffect(() => {
    const el = root.current
    el.style.visibility = 'hidden' // revealed exactly when Beyond ends (hard cut behind the white)

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.work__card') // 5 projects + the archive card
      const last = WORK.length - 1

      // The CURRENT card is physically bigger (width + height change). Text stays the same size, like the video.
      const layout = (p) => {
        const u = el.clientWidth / 100
        const S = sizes()
        const pp = clamp((p - 0.06) / 0.94, 0, 1) // cards stay still while the white is fading out
        const act = pp * last                       // 0 (Logan) ... 4 (Meridian)

        track.current.style.gap = `${S.gap * u}px`
        track.current.style.paddingLeft = `${S.padL * u}px`
        track.current.style.paddingRight = `${S.padR * u}px`

        cards.forEach((card, i) => {
          const isEnd = i === cards.length - 1
          const a = isEnd ? 0 : 1 - Math.min(Math.abs(i - act), 1)
          card.style.width = `${(isEnd ? S.end : S.small + (S.big - S.small) * ease(a)) * u}px`
          card.style.zIndex = isEnd ? 1 : Math.round(10 + a * 10)
        })

        // total travel = width of the row in its FINAL state (Meridian big, end card flush right)
        const total = S.padL + last * S.small + S.big + S.end + (cards.length - 1) * S.gap + S.padR
        gsap.set(track.current, { x: -pp * (total - 100) * u })
      }

      layout(0)
      ScrollTrigger.create({
        id: 'work', trigger: el, start: 'top top', end: pinEnd('+=300%', '+=240%'), pin: true,
        invalidateOnRefresh: true,
        onUpdate: (s) => layout(s.progress),
        onRefresh: (s) => layout(s.progress),
      })

      // Work only exists after Beyond's pin has finished
      const reveal = ScrollTrigger.create({
        id: 'workReveal',
        start: () => ScrollTrigger.getById('beyond').end,
        end: 'max',
        invalidateOnRefresh: true,
        onToggle: (self) => { el.style.visibility = self.isActive ? 'visible' : 'hidden' },
      })
      el.style.visibility = reveal.isActive ? 'visible' : 'hidden'

      // white veil fades out AND the cards go blurry -> sharp (5.80s -> 5.93s in the video)
      const fade = { trigger: el, start: 'top top', end: '+=35%', scrub: true }
      gsap.fromTo('.work__flash', { opacity: 1 }, { opacity: 0, ease: 'power1.out', scrollTrigger: fade })
      gsap.fromTo('.work__stage', { filter: 'blur(10px)' }, { filter: 'blur(0px)', ease: 'power1.out', scrollTrigger: fade })
    }, root)

    return () => { ctx.revert(); el.style.visibility = '' }
  }, [])

  const toArchive = (e) => {
    e.preventDefault()
    const st = ScrollTrigger.getById('archive')
    if (st && window.__lenis) window.__lenis.scrollTo(st.start, { duration: 1.6 })
  }

  return (
    <div className="work-wrap">
      <section ref={root} id="work" className="work" data-section="work" data-nav-theme="dark">
        <span className="work__label">SELECTED WORK</span>

        <div className="work__stage">
          <div ref={track} className="work__track">
            {WORK.map((w) => <WorkCard key={w.slug} w={w} />)}

            <div className="work__card work__end">
              <div className="work__inner work__inner--end">
                <span className="work__count">05 / 05</span>
                <h3>See the full archive</h3>
                <a href="#archive" className="work__open" onClick={toArchive}>
                  Open archive <ArrowRight size={13} />
                </a>
              </div>
            </div>
          </div>
        </div>

        <span className="work__flash" aria-hidden="true" />
      </section>
    </div>
  )
}