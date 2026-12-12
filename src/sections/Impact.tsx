import { METRICS } from '../data/metrics'
import { CountUp } from '../components/ui/CountUp'
import { Reveal } from '../components/ui/Reveal'
import { SectionHead } from '../components/ui/SectionHead'

export function Impact() {
  return (
    <section id="impact" className="section" aria-labelledby="impact-title">
      <div className="container">
        <SectionHead
          id="impact-title"
          title="Measured results"
          lede="Figures from benchmarks I ran and work I shipped, each shown with the conditions it was measured under."
        />
        <Reveal as="ul" className="metrics">
          {METRICS.map((m) => (
            <li key={m.label} className="metric">
              <p className="metric__value">
                <CountUp value={m.value} decimals={m.decimals} suffix={m.suffix} />
              </p>
              <p className="metric__label">{m.label}</p>
              <p className="metric__ctx">{m.context}</p>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
