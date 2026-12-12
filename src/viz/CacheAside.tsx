import { useState } from 'react'

const MISS_MS = 244.71
const HIT_MS = 23

type Mode = 'hit' | 'miss'

const STEPS: Record<Mode, string[]> = {
  miss: [
    'The client requests a video.',
    'The API asks RapidKV for it: miss.',
    'The API queries MongoDB.',
    'The API stores the result in RapidKV for next time.',
    'The response returns to the client.',
  ],
  hit: [
    'The client requests a video.',
    'The API asks RapidKV for it: hit.',
    'The API responds straight from memory. MongoDB is never touched.',
  ],
}

const NODES = [
  { id: 'client', label: 'Client' },
  { id: 'api', label: 'Backend API' },
  { id: 'kv', label: 'RapidKV' },
  { id: 'db', label: 'MongoDB' },
] as const

/** PlayHub's cache-aside flow, with the measured latency of each path. */
export function CacheAside() {
  const [mode, setMode] = useState<Mode>('miss')
  const ms = mode === 'hit' ? HIT_MS : MISS_MS

  return (
    <div className="viz aside">
      <div className="seg" role="group" aria-label="Request outcome">
        {(['miss', 'hit'] as const).map((m) => (
          <button key={m} type="button" className="seg__btn" aria-pressed={mode === m} onClick={() => setMode(m)}>
            Cache {m}
          </button>
        ))}
      </div>

      <div className="aside__flow" data-mode={mode} aria-hidden="true">
        {NODES.map((n, i) => (
          <div key={n.id} className="aside__item">
            <span className="aside__node" data-off={mode === 'hit' && n.id === 'db'}>
              {n.label}
            </span>
            {i < NODES.length - 1 && <span className="aside__link" data-off={mode === 'hit' && n.id === 'kv'} />}
          </div>
        ))}
      </div>

      <ol className="aside__steps" aria-live="polite">
        {STEPS[mode].map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ol>

      <div className="bars" aria-label="Measured latency">
        <div className="bar" data-on={mode === 'miss'}>
          <span className="bar__label mono">Cache miss</span>
          <span className="bar__track">
            <span className="bar__fill" style={{ width: '100%' }} />
          </span>
          <span className="bar__value mono">{MISS_MS.toFixed(2)} ms</span>
        </div>
        <div className="bar" data-on={mode === 'hit'}>
          <span className="bar__label mono">Cache hit</span>
          <span className="bar__track">
            <span className="bar__fill" style={{ width: `${(HIT_MS / MISS_MS) * 100}%` }} />
          </span>
          <span className="bar__value mono">≈{HIT_MS} ms</span>
        </div>
      </div>
      <p className="viz__note">
        Selected path: <strong>{ms === HIT_MS ? '≈23 ms' : '244.71 ms'}</strong>. Latencies are the figures measured for PlayHub.
      </p>
    </div>
  )
}
