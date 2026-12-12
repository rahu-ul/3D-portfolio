import type { CSSProperties, ElementType, ReactNode } from 'react'
import { useInView } from '../../hooks/useInView'

interface Props {
  as?: ElementType
  className?: string
  /** Stagger delay in milliseconds. */
  delay?: number
  children: ReactNode
}

/** Subtle entrance: 10px rise + fade, once. Disabled by CSS when prefers-reduced-motion is set. */
export function Reveal({ as: Tag = 'div', className = '', delay = 0, children }: Props) {
  const { ref, inView } = useInView<HTMLElement>({ once: true })
  return (
    <Tag
      ref={ref}
      className={`reveal ${className}`.trim()}
      data-in={inView}
      style={{ '--d': `${delay}ms` } as CSSProperties}
    >
      {children}
    </Tag>
  )
}
