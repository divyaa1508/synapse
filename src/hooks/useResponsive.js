import { useEffect, useState } from 'react'

const read = () => ({
  isMobile: window.matchMedia('(max-width: 820px)').matches,
  isTablet: window.matchMedia('(max-width: 1100px)').matches,
})

export default function useResponsive() {
  const [state, setState] = useState(read)

  useEffect(() => {
    const onResize = () => setState(read())
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  return state
}