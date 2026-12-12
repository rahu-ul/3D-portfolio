import { useState } from 'react'
import { useInView } from '../hooks/useInView'

const STAGES = [
  { id: 'client', title: 'Clients', sub: '25 concurrent in the benchmark' },
  { id: 'server', title: 'TCP server', sub: 'Multithreaded connection handling' },
  { id: 'processor', title: 'Command processor', sub: 'SET · GET · EXPIRE · INFO' },
  { id: 'storage', title: 'In-memory storage', sub: 'Strings, lists, sets, hashes, sorted sets' },
] as const

type StageId = (typeof STAGES)[number]['id']

const SUBSYSTEMS: { id: string; label: string; stage: StageId; text: string }[] = [
  {
    id: 'concurrency',
    label: 'Concurrent clients',
    stage: 'server',
    text: 'A multithreaded TCP server handles many clients at once. The benchmark ran 25 concurrent clients against it.',
  },
  {
    id: 'metrics',
    label: 'Monitoring metrics',
    stage: 'processor',
    text: 'The INFO command reports runtime metrics, so the server can be inspected while it runs.',
  },
  {
    id: 'ttl',
    label: 'TTL expiration',
    stage: 'storage',
    text: 'A key can carry a time-to-live. Once it passes, the key is treated as gone.',
  },
  {
    id: 'lru',
    label: 'LRU eviction',
    stage: 'storage',
    text: 'When the store reaches its limit, the least recently used key is evicted to make room for new data.',
  },
  {
    id: 'aof',
    label: 'AOF persistence',
    stage: 'processor',
    text: 'Write commands are appended to a log file, giving the in-memory dataset a durable record.',
  },
  {
    id: 'recovery',
    label: 'Crash recovery',
    stage: 'storage',
    text: 'After a crash or restart, the append-only file is replayed to rebuild the in-memory state. Shutdown is handled gracefully.',
  },
]

/** Request path through RapidKV. Pick a subsystem to see which stage it lives in. */
export function RapidKVPipeline() {
  const [selected, setSelected] = useState(SUBSYSTEMS[0].id)
  const { ref, inView } = useInView<HTMLDivElement>({ rootMargin: '0px' })
  const current = SUBSYSTEMS.find((s) => s.id === selected) ?? SUBSYSTEMS[0]

  return (
    <div ref={ref} className="viz pipe-viz" data-live={inView}>
      <ol className="pipe" aria-label="Request path through RapidKV">
        {STAGES.map((stage, i) => (
          <li key={stage.id} className="pipe__stage" data-active={current.stage === stage.id} style={{ '--i': i } as React.CSSProperties}>
            <span className="pipe__title">{stage.title}</span>
            <span className="pipe__sub">{stage.sub}</span>
          </li>
        ))}
      </ol>

      <div className="pipe__subs" role="group" aria-label="Internal subsystems">
        {SUBSYSTEMS.map((s) => (
          <button
            key={s.id}
            type="button"
            className="chip-btn"
            aria-pressed={selected === s.id}
            onClick={() => setSelected(s.id)}
          >
            {s.label}
          </button>
        ))}
      </div>
      <p className="pipe__text" aria-live="polite">
        <strong>{current.label}.</strong> {current.text}
      </p>
    </div>
  )
}
