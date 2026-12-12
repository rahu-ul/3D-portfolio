import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { NAV, SECTION_IDS, SITE } from '../../config/site'
import { useActiveSection } from '../../hooks/useActiveSection'

export function Nav() {
  const active = useActiveSection(SECTION_IDS)
  const current = active === 'lab' ? 'work' : active
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  const panel = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Mobile menu: lock page scroll, move focus in, close on Escape or when resized to desktop.
  useEffect(() => {
    if (!open) return
    const html = document.documentElement
    const prev = html.style.overflow
    html.style.overflow = 'hidden'
    panel.current?.querySelector<HTMLElement>('a')?.focus()
    const onResize = () => window.innerWidth > 760 && setOpen(false)
    window.addEventListener('resize', onResize)
    return () => {
      html.style.overflow = prev
      window.removeEventListener('resize', onResize)
    }
  }, [open])

  const close = (returnFocus = false) => {
    setOpen(false)
    if (returnFocus) toggle.current?.focus()
  }

  const onKeyDown = (e: KeyboardEvent) => {
    if (!open) return
    if (e.key === 'Escape') {
      e.preventDefault()
      close(true)
      return
    }
    if (e.key !== 'Tab') return
    const items = [toggle.current, ...(panel.current?.querySelectorAll<HTMLElement>('a') ?? [])].filter(
      (el): el is HTMLElement => !!el,
    )
    const first = items[0]
    const last = items[items.length - 1]
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault()
      last.focus()
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault()
      first.focus()
    }
  }

  return (
    <header className="nav" data-scrolled={scrolled} data-open={open} onKeyDown={onKeyDown}>
      <nav className="nav__bar container" aria-label="Primary">
        <a className="nav__brand" href="#top" onClick={() => close()}>
          {SITE.name}
        </a>

        <ul className="nav__links">
          {NAV.map((l) => (
            <li key={l.id}>
              <a href={`#${l.id}`} aria-current={current === l.id ? 'true' : undefined}>
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a className="nav__resume" href={SITE.resume} target="_blank" rel="noopener noreferrer">
              Resume
            </a>
          </li>
        </ul>

        <button
          ref={toggle}
          type="button"
          className="nav__toggle"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((o) => !o)}
        >
          <span aria-hidden="true" />
          <span aria-hidden="true" />
        </button>
      </nav>

      <div id="mobile-menu" ref={panel} className="nav__panel" hidden={!open}>
        <ul>
          {NAV.map((l) => (
            <li key={l.id}>
              <a href={`#${l.id}`} aria-current={current === l.id ? 'true' : undefined} onClick={() => close()}>
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a href={SITE.resume} target="_blank" rel="noopener noreferrer" onClick={() => close()}>
              Resume
            </a>
          </li>
        </ul>
      </div>
    </header>
  )
}
