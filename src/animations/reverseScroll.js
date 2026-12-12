import { ScrollTrigger } from './scrollAnimations'

let running = false

const clamp = (v, a, b) => Math.min(b, Math.max(a, v))
const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)

// Smoothly scrolls back to the header, section by section (like the end of the reference video)
export function reverseToTop() {
  const lenis = window.__lenis
  if (!lenis || running) return

  const cta = document.getElementById('cta')
  const stops = [
    cta ? cta.getBoundingClientRect().top + window.scrollY - 10 : null,
    ...['archive', 'work', 'beyond', 'showcase', 'hero'].map((id) => ScrollTrigger.getById(id)?.start),
    0,
  ]
    .filter((v) => v != null && v < lenis.scroll - 8)
    .filter((v, i, arr) => arr.indexOf(v) === i)
    .sort((a, b) => b - a)

  if (!stops.length) return

  running = true
  let i = 0
  let cancelled = false
  const startedAt = performance.now()
  const events = ['wheel', 'touchstart', 'keydown']

  const cleanup = () => {
    running = false
    events.forEach((e) => window.removeEventListener(e, onUser))
  }
  // user input cancels the auto-scroll (ignore the first 700 ms: trackpad inertia)
  const onUser = () => {
    if (performance.now() - startedAt < 700) return
    cancelled = true
    cleanup()
    lenis.scrollTo(lenis.scroll, { immediate: true, force: true })
  }
  events.forEach((e) => window.addEventListener(e, onUser, { passive: true }))

  const next = () => {
    if (cancelled) return
    if (i >= stops.length) return cleanup()
    const target = stops[i++]
    const dist = Math.abs(lenis.scroll - target)
    lenis.scrollTo(target, {
      duration: clamp((dist / window.innerHeight) * 0.28, 0.9, 1.7), // ~1s per section
      easing: easeInOutCubic,
      force: true,
      onComplete: next,
    })
  }
  next()
}