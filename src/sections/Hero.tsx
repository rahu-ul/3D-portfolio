import { SITE } from '../config/site'
import { HeroVisual } from '../scene/HeroVisual'
import { ExtLink } from '../components/ui/ExtLink'

export function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="container hero__grid">
        <div className="hero__copy">
          <p className="hero__label mono" data-s="0">
            Software Engineer / Systems Builder
          </p>
          <h1 id="hero-title" className="hero__title">
            <span className="hero__name" data-s="1">
              {SITE.name}
            </span>
            <span className="hero__headline" data-s="2">
              Engineering ideas into high-performance systems.
            </span>
          </h1>
          <p className="hero__lede" data-s="3">
            I build scalable backend systems, intelligent applications and full-stack products with a focus on
            performance, reliability and thoughtful engineering.
          </p>
          <div className="hero__cta" data-s="4">
            <a className="btn btn--primary" href="#work">
              Explore My Work
            </a>
            <a className="btn btn--ghost" href={SITE.resume} target="_blank" rel="noopener noreferrer">
              View Resume
            </a>
          </div>
          <ul className="hero__links" data-s="4" aria-label="Profiles">
            <li>
              <ExtLink href={SITE.github}>GitHub</ExtLink>
            </li>
            <li>
              <ExtLink href={SITE.linkedin}>LinkedIn</ExtLink>
            </li>
            <li>
              <ExtLink href={SITE.leetcode}>LeetCode</ExtLink>
            </li>
          </ul>

          <dl className="hero__proof" data-s="5">
            <div>
              <dt>RapidKV, a key-value store in Java</dt>
              <dd className="mono">57,956 ops/sec · 1.74 ms P99</dd>
            </div>
            <div>
              <dt>PlayHub query latency with RapidKV as cache</dt>
              <dd className="mono">244.71 ms → 23 ms</dd>
            </div>
            <div>
              <dt>B.Tech CSE (AI &amp; DS), graduating 2027</dt>
              <dd className="mono">Open to SDE roles and internships</dd>
            </div>
          </dl>
        </div>

        <HeroVisual />
      </div>
    </section>
  )
}
