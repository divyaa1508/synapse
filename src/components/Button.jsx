import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

const rootV = { rest: { y: 0, scale: 1 }, hover: { y: -2 } }
const arrowV = { rest: { x: 0 }, hover: { x: 4 } }

// variant: 'light' | 'dark' | 'glass'
export default function Button({ variant = 'light', arrow = false, href, children, className = '', ...rest }) {
  const Tag = href ? motion.a : motion.button
  return (
    <Tag
      href={href}
      className={`btn btn--${variant} ${className}`}
      variants={rootV}
      initial="rest"
      whileHover="hover"
      whileTap={{ scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 420, damping: 26 }}
      {...rest}
    >
      <span>{children}</span>
      {arrow && (
        <motion.span variants={arrowV} style={{ display: 'inline-flex' }}>
          <ArrowRight size={14} strokeWidth={2.2} />
        </motion.span>
      )}
    </Tag>
  )
}