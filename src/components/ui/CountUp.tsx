import { useEffect, useState } from 'react'
import { useInView } from '../../hooks/useInView'
import { usePrefersReducedMotion } from '../../hooks/useMediaQuery'

interface Props {
  value: number
  decimals?: number
  suffix?: string
  duration?: number
}

const fmt = (n: number, decimals: number) =>
  n.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })

/**
 * Counts up once when scrolled into view. The final value is always present in the DOM
 * (invisible ghost) so layout never shifts and screen readers read the real number.
 */
export function CountUp({ value, decimals = 0, suffix = '', duration = 1400 }: Props) {
  const { ref, inView } = useInView<HTMLSpanElement>({ once: true, threshold: 0.4 })
  const reduced = usePrefersReducedMotion()
  const [current, setCurrent] = useState<number | null>(null)

  useEffect(() => {
    if (!inView || reduced) return
    let raf = 0
    const start = performance.now()
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration)
      const eased = p === 1 ? 1 : 1 - Math.pow(2, -10 * p)
      setCurrent(value * eased)
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, reduced, value, duration])

  const finalText = `${fmt(value, decimals)}${suffix}`
  const shown = reduced || current === null ? (reduced ? finalText : `${fmt(0, decimals)}${suffix}`) : `${fmt(current, decimals)}${suffix}`

  return (
    <span ref={ref} className="count">
      <span className="count__ghost">{finalText}</span>
      <span className="count__live" aria-hidden="true">
        {shown}
      </span>
    </span>
  )
}
