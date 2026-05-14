import { useState, useEffect, useRef } from 'react'

/**
 * Returns [ref, isVisible] — triggers once when element enters viewport.
 */
export function useIntersection(threshold = 0.1) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold }
    )
    const el = ref.current
    if (el) obs.observe(el)
    return () => { if (el) obs.unobserve(el) }
  }, [threshold])

  return [ref, visible]
}
