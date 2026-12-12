export const EASE = [0.22, 1, 0.36, 1]

export const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, delay: 0.25 + i * 0.12, ease: EASE },
  }),
}

export const lineReveal = {
  hidden: { y: '110%' },
  show: (i = 0) => ({
    y: 0,
    transition: { duration: 1, delay: 0.15 + i * 0.12, ease: EASE },
  }),
}