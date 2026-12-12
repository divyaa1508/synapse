import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

// Flat card (the video has no 3D tilt). Only a tiny hover lift + "View project".
export default function WorkCard({ w }) {
  return (
    <a
      href="#work"
      className={`work__card work__card--${w.slug}`}
      style={{ '--accent': w.accent }}
      onClick={(e) => e.preventDefault()}
    >
      <motion.div
        className="work__inner"
        whileHover={{ y: -3 }}
        transition={{ type: 'spring', stiffness: 260, damping: 24 }}
      >
        <span className="work__glow" />

        <header className="work__head">
          <span className="work__num">{w.n}</span>
          <span className="work__slug">{w.handle}</span>
          <span className="work__year">{w.year}</span>
        </header>

        <footer className="work__foot">
          <div>
            <h3>{w.name}</h3>
            <p>{w.tags}</p>
          </div>
          <span className="work__view">View project <ArrowRight size={12} /></span>
        </footer>
      </motion.div>
    </a>
  )
}