import { useEffect, useState } from 'react'

// true while the element is on (or near) the screen — used to pause WebGL when off-screen
export default function useInView(ref, rootMargin = '250px') {
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { rootMargin })
    io.observe(el)
    return () => io.disconnect()
  }, [ref, rootMargin])

  return inView
}