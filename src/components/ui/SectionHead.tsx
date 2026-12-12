import type { ReactNode } from 'react'

interface Props {
  id: string
  title: ReactNode
  lede?: ReactNode
  meta?: string
}

/** Shared section heading: asymmetric on desktop (title left, lede right). */
export function SectionHead({ id, title, lede, meta }: Props) {
  return (
    <header className="shead">
      {meta && <p className="mono shead__meta">{meta}</p>}
      <h2 id={id} className="shead__title">
        {title}
      </h2>
      {lede && <p className="shead__lede">{lede}</p>}
    </header>
  )
}
