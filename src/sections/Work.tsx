import type { ReactNode } from 'react'
import { CASE_STUDIES, OTHER_PROJECTS, type CaseStudy } from '../data/projects'
import { SITE } from '../config/site'
import { ExtLink } from '../components/ui/ExtLink'
import { Reveal } from '../components/ui/Reveal'
import { SectionHead } from '../components/ui/SectionHead'
import { RapidKVPipeline } from '../viz/RapidKVPipeline'
import { Terminal } from '../viz/Terminal'
import { CacheAside } from '../viz/CacheAside'
import { ShoporaMap } from '../viz/ShoporaMap'

function Links({ cs }: { cs: CaseStudy }) {
  return (
    <p className="case__links">
      <ExtLink href={cs.repo}>GitHub repository</ExtLink>
      {cs.live && <ExtLink href={cs.live}>Live demo</ExtLink>}
    </p>
  )
}

function Stack({ items }: { items: string[] }) {
  return (
    <ul className="stack mono" aria-label="Technologies">
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  )
}

function Story({ cs }: { cs: CaseStudy }) {
  return (
    <div className="case__story">
      <div>
        <h4>Engineering problem</h4>
        <p>{cs.problem}</p>
      </div>
      <div>
        <h4>Solution</h4>
        <p>{cs.solution}</p>
      </div>
    </div>
  )
}

function Decisions({ cs }: { cs: CaseStudy }) {
  return (
    <div className="case__decisions">
      <h4>Key engineering decisions</h4>
      <dl>
        {cs.decisions.map((d) => (
          <div key={d.title}>
            <dt>{d.title}</dt>
            <dd>{d.body}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

function Results({ cs }: { cs: CaseStudy }) {
  return (
    <dl className="results">
      {cs.results.map((r) => (
        <div key={r.label}>
          <dd className="results__value">{r.value}</dd>
          <dt className="results__label">{r.label}</dt>
        </div>
      ))}
    </dl>
  )
}

function Features({ cs }: { cs: CaseStudy }) {
  return (
    <details className="features">
      <summary>Full feature list</summary>
      <ul>
        {cs.features.map((f) => (
          <li key={f}>{f}</li>
        ))}
      </ul>
    </details>
  )
}

function Case({ cs, className, children, aside }: { cs: CaseStudy; className: string; children?: ReactNode; aside: ReactNode }) {
  return (
    <Reveal as="article" className={`case ${className}`}>
      <div className="case__head">
        <h3 id={`${cs.id}-title`} className="case__name">
          {cs.name}
        </h3>
        <div className="case__meta">
          <p className="case__kicker">{cs.kicker}</p>
          <p className="case__period mono">{cs.period}</p>
          <Links cs={cs} />
          <Stack items={cs.stack} />
        </div>
      </div>
      <div className="case__main">
        <Story cs={cs} />
        {children}
      </div>
      <div className="case__aside">{aside}</div>
    </Reveal>
  )
}

export function Work() {
  const [rapidkv, playhub, shopora] = CASE_STUDIES
  return (
    <section id="work" className="section section--work" aria-labelledby="work-title">
      <div className="container">
        <SectionHead
          id="work-title"
          title="Selected work"
          lede="Three projects, built to be run rather than shown. RapidKV is the foundation: PlayHub uses it as its cache, and both are measured."
        />

        {/* Flagship */}
        <Reveal as="article" className="case case--flagship">
          <div className="case__head">
            <h3 id="rapidkv-title" className="case__name case__name--xl">
              {rapidkv.name}
            </h3>
            <div className="case__meta">
              <p className="case__kicker">{rapidkv.kicker}</p>
              <p className="case__period mono">{rapidkv.period}</p>
              <Links cs={rapidkv} />
              <Stack items={rapidkv.stack} />
            </div>
          </div>
          <Story cs={rapidkv} />
          <div className="case__viz">
            <div className="case__viz-main">
              <h4>How a request moves through it</h4>
              <RapidKVPipeline />
            </div>
            <div className="case__viz-side">
              <h4>Try the command protocol</h4>
              <Terminal />
            </div>
          </div>
          <div className="case__lower">
            <Decisions cs={rapidkv} />
            <div>
              <h4>Benchmark</h4>
              <Results cs={rapidkv} />
              <p className="case__fine">Author-run benchmark: 50,000 operations across 25 concurrent clients.</p>
              <Features cs={rapidkv} />
            </div>
          </div>
        </Reveal>

        <Case cs={playhub} className="case--split" aside={<CacheAside />}>
          <Decisions cs={playhub} />
          <Results cs={playhub} />
          <Features cs={playhub} />
        </Case>

        <Case cs={shopora} className="case--split case--flip" aside={<ShoporaMap />}>
          <Decisions cs={shopora} />
          <Results cs={shopora} />
          <Features cs={shopora} />
        </Case>

        <div className="more">
          <h3 className="more__title">More on GitHub</h3>
          <ul className="more__list">
            {OTHER_PROJECTS.map((p) => (
              <li key={p.name}>
                <ExtLink href={p.repo} className="more__item">
                  <span className="more__name">{p.name}</span>
                  <span className="more__type mono">{p.type}</span>
                  <span className="more__desc">{p.description}</span>
                  <span className="more__tech mono">{p.tech}</span>
                </ExtLink>
              </li>
            ))}
          </ul>
          <p className="more__all">
            <ExtLink href={`${SITE.github}?tab=repositories`}>All repositories on GitHub</ExtLink>
          </p>
        </div>
      </div>
    </section>
  )
}
