import type { AnchorHTMLAttributes } from 'react'

/** External link that opens safely in a new tab. */
export function ExtLink({ children, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a {...rest} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  )
}
