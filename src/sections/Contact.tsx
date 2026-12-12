import { useEffect, useRef, useState } from 'react'
import { SITE } from '../config/site'
import { ExtLink } from '../components/ui/ExtLink'
import { Reveal } from '../components/ui/Reveal'

export function Contact() {
  const [copied, setCopied] = useState(false)
  const timer = useRef<number>(0)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email)
      setCopied(true)
      window.clearTimeout(timer.current)
      timer.current = window.setTimeout(() => setCopied(false), 2200)
    } catch {
      window.prompt('Copy this email address', SITE.email)
    }
  }

  return (
    <section id="contact" className="section section--contact" aria-labelledby="contact-title">
      <div className="container">
        <Reveal>
          <h2 id="contact-title" className="contact__title">
            Let’s build something
            <br />
            that matters.
          </h2>
          <p className="contact__lede">
            I’m looking for software engineering roles and internships. The fastest way to reach me is email.
          </p>
          <div className="contact__primary">
            <a className="contact__email" href={`mailto:${SITE.email}`}>
              {SITE.email}
            </a>
            <button type="button" className="btn btn--ghost btn--sm" onClick={copy}>
              {copied ? 'Copied' : 'Copy email'}
            </button>
            <span className="sr-only" role="status">
              {copied ? 'Email address copied to clipboard' : ''}
            </span>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <ul className="contact__list">
            <li>
              <span className="mono">Resume</span>
              <a href={SITE.resume} download>
                Download PDF
              </a>
            </li>
            <li>
              <span className="mono">GitHub</span>
              <ExtLink href={SITE.github}>github.com/rahu-ul</ExtLink>
            </li>
            <li>
              <span className="mono">LinkedIn</span>
              <ExtLink href={SITE.linkedin}>linkedin.com/in/rahu-ul</ExtLink>
            </li>
            <li>
              <span className="mono">LeetCode</span>
              <ExtLink href={SITE.leetcode}>leetcode.com/u/rahulsharmaglb</ExtLink>
            </li>
            <li>
              <span className="mono">Phone</span>
              <a href={SITE.phoneHref}>{SITE.phone}</a>
            </li>
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
