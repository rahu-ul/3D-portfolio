import { SKILLS } from '../data/skills'
import { Reveal } from '../components/ui/Reveal'
import { SectionHead } from '../components/ui/SectionHead'

export function Skills() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <div className="container">
        <SectionHead
          id="skills-title"
          title="Skills, with the project that proves each"
          lede="Grouped by the kind of engineering they support. No self-rated bars: every group points to where it was used."
        />
        <div className="bento">
          {SKILLS.map((g, i) => (
            <Reveal key={g.id} as="section" className={`skill skill--${g.id}`} delay={Math.min(i, 4) * 40}>
              <h3 className="skill__title">{g.title}</h3>
              <ul className="skill__items mono">
                {g.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
              <p className="skill__ev">{g.evidence}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
