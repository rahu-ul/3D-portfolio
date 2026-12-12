import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { renderToString } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import App from './App'
import { SITE } from './config/site'

/** Smoke test: server-render the whole page (3D scene is lazy and client-only) and inspect the HTML. */
const html = renderToString(<App />)
const hrefs = [...html.matchAll(/href="([^"]+)"/g)].map((m) => m[1].replace(/&amp;/g, '&'))
const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]))

describe('page content', () => {
  it('renders the hero headline, name and CTAs', () => {
    expect(html).toContain('Engineering ideas into high-performance systems.')
    expect(html).toContain('Rahul Sharma')
    expect(html).toContain('Explore My Work')
    expect(html).toContain('View Resume')
  })

  it('shows verified metrics', () => {
    for (const s of ['57,956', '1.74', '244.71', '600', 'GSSoC 2025']) expect(html).toContain(s)
  })

  it('has exactly one h1 and no heading level skips between h1 and h2', () => {
    expect(html.match(/<h1[\s>]/g)).toHaveLength(1)
    const levels = [...html.matchAll(/<h([1-4])[\s>]/g)].map((m) => Number(m[1]))
    for (let i = 1; i < levels.length; i++) expect(levels[i] - levels[i - 1]).toBeLessThanOrEqual(1)
  })

  it('includes every featured project and the secondary projects', () => {
    for (const s of ['RapidKV', 'PlayHub', 'Shopora', 'MannSakha Chatbot', 'Uber Clone', 'Spotify Clone']) {
      expect(html).toContain(s)
    }
  })
})

describe('links', () => {
  it('every in-page anchor points at an existing id', () => {
    for (const h of hrefs.filter((x) => x.startsWith('#'))) expect(ids.has(h.slice(1)), h).toBe(true)
  })

  it('external links open safely', () => {
    const tags = [...html.matchAll(/<a [^>]*target="_blank"[^>]*>/g)].map((m) => m[0])
    expect(tags.length).toBeGreaterThan(8)
    for (const t of tags) expect(t, t).toContain('noopener')
  })

  it('contact details match the verified values', () => {
    expect(hrefs).toContain(`mailto:${SITE.email}`)
    expect(hrefs).toContain(SITE.github)
    expect(hrefs).toContain(SITE.linkedin)
    expect(hrefs).toContain(SITE.resume)
    expect(hrefs).toContain('https://shopora-zeta.vercel.app')
    expect(hrefs).toContain('https://github.com/rahu-ul/RapidKV')
  })

  it('resume and image assets exist in /public', () => {
    for (const f of ['Rahul_Sharma_Resume.pdf', 'profile-480.webp', 'profile.webp', 'og-image.png', 'favicon.svg']) {
      expect(existsSync(join(process.cwd(), 'public', f)), f).toBe(true)
    }
  })
})

describe('accessibility basics', () => {
  it('has a skip link, a main landmark and labelled sections', () => {
    expect(html).toContain('href="#main"')
    expect(html).toContain('<main id="main"')
    expect((html.match(/aria-labelledby=/g) ?? []).length).toBeGreaterThanOrEqual(6)
  })

  it('every image has alt text', () => {
    for (const m of html.matchAll(/<img\b[^>]*>/g)) expect(m[0]).toMatch(/\salt="[^"]+"/)
  })
})
