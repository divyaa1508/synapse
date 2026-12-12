import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import StarIcon from './StarIcon'
import useResponsive from '../hooks/useResponsive'
import { reverseToTop } from '../animations/reverseScroll'

// target = id of the section on the page
const LINKS = [
  { label: 'Surfaces', target: 'surfaces' },
  { label: 'Neural', target: 'neural' },
  { label: 'Studio', target: 'work' },
  { label: 'Changelog', target: 'archive' },
  { label: 'Search', target: null }, // search overlay will be added later
]

export default function Navbar() {
  const { isMobile } = useResponsive()
  const [theme, setTheme] = useState('dark')
  const [active, setActive] = useState(null)
  const [open, setOpen] = useState(false)

  // Detect which section is under the navbar (theme) and in the viewport centre (active link)
  useEffect(() => {
    let raf = 0
    const probe = () => {
      const x = window.innerWidth / 2
      const under = document
        .elementsFromPoint(x, 36)
        .map((el) => el.closest('[data-nav-theme]'))
        .find(Boolean)
      if (under) setTheme(under.dataset.navTheme)

      const centre = document
        .elementsFromPoint(x, window.innerHeight / 2)
        .map((el) => el.closest('[data-section]'))
        .find(Boolean)
      setActive(centre ? centre.dataset.section : null)
    }
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(probe)
    }
    probe()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  const goTo = (e, id) => {
    e.preventDefault()
    setOpen(false)
    if (!id) return
    const el = document.getElementById(id)
    if (!el) return
    if (window.__lenis) window.__lenis.scrollTo(el, { duration: 1.6 })
    else el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <motion.nav
      className="nav"
      data-theme={theme}
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
    >
      <a
  href="#top"
  className="nav__logo"
  aria-label="Synapse home"
  onClick={(e) => {
    e.preventDefault()
    const l = window.__lenis
    if (!l) return
    // far from the top -> page-by-page return, otherwise a normal smooth scroll
    l.scroll > window.innerHeight * 2 ? reverseToTop() : l.scrollTo(0, { duration: 1.6 })
  }}
>
  <StarIcon size={15} />
</a>

      {!isMobile && (
        <ul className="nav__links">
          {LINKS.map((l) => (
            <li key={l.label}>
              <a
                href={l.target ? `#${l.target}` : '#'}
                className={`nav__link ${active === l.target ? 'is-active' : ''}`}
                onClick={(e) => goTo(e, l.target)}
              >
                {active === l.target && l.target && (
                  <motion.span layoutId="nav-pill" className="nav__pill" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />
                )}
                <span>{l.label}</span>
              </a>
            </li>
          ))}
        </ul>
      )}

      <a href="#cta" className="nav__cta" onClick={(e) => goTo(e, 'cta')}>
        Get started
      </a>

      {isMobile && (
        <button className="nav__burger" onClick={() => setOpen((v) => !v)} aria-label="Toggle menu">
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      )}

      <AnimatePresence>
        {isMobile && open && (
          <motion.ul
            className="nav__panel"
            initial={{ opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: 0.25 }}
          >
            {LINKS.map((l) => (
              <li key={l.label}>
                <a href={l.target ? `#${l.target}` : '#'} onClick={(e) => goTo(e, l.target)}>
                  {l.label}
                </a>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}