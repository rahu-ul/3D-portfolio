import { useCallback, useEffect, useReducer, useState } from 'react'
import { LRUCache } from '../lib/lru'
import { useInView } from '../hooks/useInView'

const CAPACITY = 4
const TTL_MS = 15_000
const HIT_MS = 23
const MISS_MS = 244.71
const KEYS = Array.from({ length: 8 }, (_, i) => `video:${i + 1}`)
/** A skewed access pattern: a few popular items and a long tail, like real traffic. */
const WORKLOAD = [1, 2, 3, 1, 2, 4, 1, 5, 2, 1, 6, 1, 2, 3, 7, 1]

interface Result {
  id: number
  key: string
  hit: boolean
  ms: number
  evicted: string | null
}

export function CacheLab() {
  const [cache] = useState(() => new LRUCache<true>(CAPACITY))
  const [, rerender] = useReducer((n: number) => n + 1, 0)
  const [log, setLog] = useState<Result[]>([])
  const [totals, setTotals] = useState({ requests: 0, hits: 0, ms: 0 })
  const [step, setStep] = useState<number | null>(null)
  const { ref, inView } = useInView<HTMLDivElement>({ rootMargin: '0px' })

  // Let TTL expiry show up on its own while the lab is on screen.
  useEffect(() => {
    if (!inView) return
    const id = window.setInterval(() => {
      if (cache.purgeExpired().length) rerender()
    }, 500)
    return () => window.clearInterval(id)
  }, [inView, cache])

  const request = useCallback(
    (key: string) => {
      const hit = cache.get(key) !== undefined
      const evicted = hit ? null : cache.set(key, true, TTL_MS)
      const ms = hit ? HIT_MS : MISS_MS
      setLog((l) => [{ id: (l[0]?.id ?? 0) + 1, key, hit, ms, evicted }, ...l].slice(0, 6))
      setTotals((t) => ({ requests: t.requests + 1, hits: t.hits + (hit ? 1 : 0), ms: t.ms + ms }))
    },
    [cache],
  )

  // Replays a fixed workload one request at a time.
  useEffect(() => {
    if (step === null) return
    const id = window.setTimeout(
      () => {
        if (step >= WORKLOAD.length) {
          setStep(null)
          return
        }
        request(`video:${WORKLOAD[step]}`)
        setStep(step + 1)
      },
      step === 0 ? 0 : 650,
    )
    return () => window.clearTimeout(id)
  }, [step, request])

  const reset = () => {
    setStep(null)
    cache.clear()
    cache.resetStats()
    setLog([])
    setTotals({ requests: 0, hits: 0, ms: 0 })
  }

  // Entries are rendered in a stable DOM order (by write time) and arranged visually with CSS `order`,
  // so reordering on a hit never re-inserts a node and restarts its TTL animation.
  const byRecency = cache.entries()
  const stable = [...byRecency].sort((a, b) => a.storedAt - b.storedAt)
  const empties = CAPACITY - byRecency.length
  const last = log[0]
  const hitRate = totals.requests ? Math.round((totals.hits / totals.requests) * 100) : 0
  const avg = totals.requests ? totals.ms / totals.requests : 0
  const saved = (totals.requests * MISS_MS - totals.ms) / 1000

  return (
    <div ref={ref} className="viz lab">
      <div className="lab__controls">
        <div className="lab__keys" role="group" aria-label="Request a video">
          {KEYS.map((k) => (
            <button key={k} type="button" className="chip-btn mono" data-cached={cache.has(k)} onClick={() => request(k)}>
              {k}
            </button>
          ))}
        </div>
        <div className="lab__actions">
          <button type="button" className="btn btn--ghost btn--sm" disabled={step !== null} onClick={() => setStep(0)}>
            {step !== null ? 'Replaying…' : 'Replay sample workload'}
          </button>
          <button type="button" className="btn btn--ghost btn--sm" onClick={reset}>
            Reset
          </button>
        </div>
      </div>

      <div className="lab__cache" aria-label={`Cache, capacity ${CAPACITY}`}>
        <p className="lab__caption mono">RapidKV · capacity {CAPACITY} · TTL {TTL_MS / 1000}s</p>
        <ol className="lab__slots">
          {stable.map((e) => {
            const rank = byRecency.indexOf(e)
            return (
              <li key={`${e.key}-${e.storedAt}`} className="slot" style={{ order: rank }}>
                <span className="slot__key mono">{e.key}</span>
                <span className="slot__tag mono">
                  {rank === 0 ? 'most recent' : rank === CAPACITY - 1 ? 'next to evict' : ''}
                </span>
                <span className="slot__ttl" style={{ animationDuration: `${TTL_MS}ms` }} />
              </li>
            )
          })}
          {Array.from({ length: empties }, (_, i) => (
            <li key={`empty-${i}`} className="slot" data-empty="true" style={{ order: 10 + i }}>
              <span className="slot__key mono">empty</span>
            </li>
          ))}
        </ol>
      </div>

      <div className="lab__result" aria-live="polite">
        {last ? (
          <>
            <p className="lab__line">
              <span className={`pill pill--${last.hit ? 'hit' : 'miss'} mono`}>{last.hit ? 'HIT' : 'MISS'}</span>{' '}
              <span className="mono">{last.key}</span> served in <strong>{last.ms === HIT_MS ? '≈23' : '244.71'} ms</strong>
              {last.hit
                ? ' straight from memory.'
                : last.evicted
                  ? ` from MongoDB, then cached. ${last.evicted} was the least recently used, so it was evicted.`
                  : ' from MongoDB, then cached.'}
            </p>
            <span key={last.id} className="lab__timing" data-hit={last.hit} aria-hidden="true" />
          </>
        ) : (
          <p className="lab__line lab__line--idle">Request a video to see what the cache does.</p>
        )}
      </div>

      <dl className="lab__stats">
        <div>
          <dt>Requests</dt>
          <dd className="mono">{totals.requests}</dd>
        </div>
        <div>
          <dt>Hit rate</dt>
          <dd className="mono">{hitRate}%</dd>
        </div>
        <div>
          <dt>Avg latency</dt>
          <dd className="mono">{totals.requests ? `${avg.toFixed(1)} ms` : '–'}</dd>
        </div>
        <div>
          <dt>Evictions</dt>
          <dd className="mono">{cache.stats.evictions}</dd>
        </div>
        <div>
          <dt>Time saved</dt>
          <dd className="mono">{totals.requests ? `${saved.toFixed(2)} s` : '–'}</dd>
        </div>
      </dl>

      <ul className="lab__log" aria-label="Recent requests">
        {log.slice(1).map((r) => (
          <li key={r.id} className="mono">
            <span data-hit={r.hit}>{r.hit ? 'HIT ' : 'MISS'}</span> {r.key} · {r.ms === HIT_MS ? '≈23' : '244.71'} ms
            {r.evicted ? ` · evicted ${r.evicted}` : ''}
          </li>
        ))}
      </ul>
      <p className="viz__note">
        A simulation running in your browser. Hit and miss latencies replay the figures measured for PlayHub (23 ms and 244.71 ms).
      </p>
    </div>
  )
}
