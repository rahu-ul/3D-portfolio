import { useEffect, useRef, useState } from 'react'

interface Options {
  /** Stop observing after the first time the element is visible. */
  once?: boolean
  rootMargin?: string
  threshold?: number
}

/** Returns a ref to attach and whether that element is currently intersecting the viewport. */
export function useInView<T extends Element = HTMLDivElement>({
  once = false,
  rootMargin = '0px 0px -8% 0px',
  threshold = 0.1,
}: Options = {}) {
  const ref = useRef<T>(null)
  // Without IntersectionObserver (very old browsers) treat everything as visible so content never stays hidden.
  const [inView, setInView] = useState(() => typeof IntersectionObserver === 'undefined')

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (typeof IntersectionObserver === 'undefined') return
    const io = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting)
        if (entry.isIntersecting && once) io.disconnect()
      },
      { rootMargin, threshold },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [once, rootMargin, threshold])

  return { ref, inView }
}
