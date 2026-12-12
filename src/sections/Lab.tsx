import { CacheLab } from '../viz/CacheLab'
import { Reveal } from '../components/ui/Reveal'
import { SectionHead } from '../components/ui/SectionHead'

export function Lab() {
  return (
    <section id="lab" className="section section--lab" aria-labelledby="lab-title">
      <div className="container">
        <SectionHead
          id="lab-title"
          title="Under the Hood"
          lede="A working cache you can poke. It uses the same ideas behind RapidKV and PlayHub: least-recently-used eviction, expiry, and a database behind it."
        />
        <div className="lab__grid">
          <Reveal className="lab__main">
            <CacheLab />
          </Reveal>
          <Reveal as="aside" className="lab__notes" delay={80}>
            <h3>What to try</h3>
            <ol>
              <li>Request <span className="mono">video:1</span>, then request it again. The first goes to MongoDB (244.71 ms), the second is served from memory (≈23 ms).</li>
              <li>Request five different videos. The cache holds four, so the least recently used one is evicted.</li>
              <li>Request an old key again after a hit on another. Recency decides who leaves, not insertion order.</li>
              <li>Wait fifteen seconds. Entries expire on their own, the same way TTLs work in RapidKV.</li>
              <li>Press “Replay sample workload” to watch the hit rate climb under skewed traffic.</li>
            </ol>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
