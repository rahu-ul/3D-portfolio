import { Reveal } from '../components/ui/Reveal'
import { SectionHead } from '../components/ui/SectionHead'

const FOCUS = [
  'Backend engineering',
  'System design',
  'Distributed systems',
  'Full-stack development',
  'AI-powered applications',
  'Performance optimization',
  'Data structures and algorithms',
]

export function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="container about">
        <SectionHead id="about-title" title="About" />
        <Reveal className="about__photo">
          <img
            src="/profile-480.webp"
            srcSet="/profile-480.webp 480w, /profile.webp 640w"
            sizes="(max-width: 760px) 70vw, 340px"
            width={480}
            height={480}
            loading="lazy"
            decoding="async"
            alt="Portrait of Rahul Sharma wearing glasses and a blue shirt"
          />
          <p className="about__cap mono">GL Bajaj Group of Institutions (AKTU)</p>
        </Reveal>
        <Reveal className="about__text" delay={80}>
          <p className="about__lead">
            I’m a final-year computer science student who learns systems by building them.
          </p>
          <p>
            Between October 2025 and March 2026 I wrote a Redis-inspired data store in Java, plugged it into a video
            platform as its cache and cut query latency from 244.71 ms to 23 ms, and shipped a MERN marketplace with a
            separate Python service for retrieval-based AI features.
          </p>
          <p>
            I’m most interested in the layer under the product: concurrency, caching, persistence, and what happens when
            a process dies mid-write. The same habit shows up in practice. I’ve solved 600+ DSA problems and had two pull
            requests merged during GSSoC 2025.
          </p>

          <dl className="about__facts">
            <div>
              <dt>Education</dt>
              <dd>B.Tech, Computer Science (AI &amp; Data Science), 2023–2027. CGPA 7.1 / 10</dd>
            </div>
            <div>
              <dt>Competitions</dt>
              <dd>Smart India Hackathon 2025, Waitlist Rank 6. QubitX 2025, finalist among 500+ engineering teams</dd>
            </div>
            <div>
              <dt>Open source</dt>
              <dd>GSSoC 2025: 2 merged PRs adding dark mode and responsive layouts to MannSakha Chatbot</dd>
            </div>
            <div>
              <dt>Looking for</dt>
              <dd>Software engineering roles and internships</dd>
            </div>
          </dl>

          <h3 className="about__h">Where I want to go deeper</h3>
          <ul className="focus mono">
            {FOCUS.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
