import { useEffect, useRef } from 'react'
import StarIcon from '../components/StarIcon'
import { gsap } from '../animations/scrollAnimations'

const COLUMNS = [
  { title: 'Product',   links: [['Surfaces', 'surfaces'], ['Neural core', 'neural'], ['Pricing', null], ['Changelog', 'archive']] },
  { title: 'Studio',    links: [['Work', 'work'], ['Process', null], ['Careers', null], ['Contact', null]] },
  { title: 'Resources', links: [['Docs', null], ['Templates', null], ['Status', null], ['Privacy', null]] },
]

export default function Footer() {
  const root = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.footer__word', { yPercent: 60, opacity: 0 }, {
        yPercent: 0, opacity: 1, ease: 'power2.out',
        scrollTrigger: { trigger: root.current, start: 'top 95%', end: 'top 55%', scrub: true },
      })
      gsap.fromTo('.footer__col', { opacity: 0, y: 24 }, {
        opacity: 1, y: 0, stagger: 0.08, ease: 'power2.out',
        scrollTrigger: { trigger: root.current, start: 'top 90%', end: 'top 50%', scrub: true },
      })
    }, root)
    return () => ctx.revert()
  }, [])

  const go = (e, id) => {
    e.preventDefault()
    const el = id && document.getElementById(id)
    if (el) window.__lenis ? window.__lenis.scrollTo(el, { duration: 1.6 }) : el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer ref={root} className="footer" data-section="footer" data-nav-theme="light">
      <div className="footer__top">
        <div className="footer__brand">
          <StarIcon size={22} className="footer__star" />
          <h2 className="footer__word">Synapse</h2>
          <p>Systems that answer first.</p>
        </div>

        <nav className="footer__cols" aria-label="Footer">
          {COLUMNS.map((col) => (
            <div key={col.title} className="footer__col">
              <h4>{col.title}</h4>
              <ul>
                {col.links.map(([label, id]) => (
                  <li key={label}><a href={id ? `#${id}` : '#'} onClick={(e) => go(e, id)}>{label}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      <div className="footer__bottom">
        <span>© 2026 Synapse Labs</span>
        <span className="footer__mono">BUILT WITH WEBGL · NO TRACKERS</span>
      </div>
    </footer>
  )
}