import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react'
import { MiniKv } from '../lib/miniKv'

interface Line {
  kind: 'in' | 'out' | 'sys'
  text: string
}

const INTRO: Line[] = [
  { kind: 'sys', text: 'Simulated session. This runs in your browser; it is not connected to a live RapidKV server.' },
  { kind: 'sys', text: 'Run a command below or type HELP.' },
]

const SUGGESTIONS = ['SET user:1 rahul', 'GET user:1', 'EXPIRE user:1 5', 'TTL user:1', 'SET session abc EX 10', 'INFO']

export function Terminal() {
  const [kv] = useState(() => new MiniKv())
  const [lines, setLines] = useState<Line[]>(INTRO)
  const [value, setValue] = useState('')
  const history = useRef<string[]>([])
  const cursor = useRef(-1)
  const screen = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = screen.current
    if (el) el.scrollTop = el.scrollHeight // scroll the terminal only, never the page
  }, [lines])

  const run = (raw: string) => {
    const cmd = raw.trim()
    if (!cmd) return
    history.current.push(cmd)
    cursor.current = history.current.length
    const out = kv.exec(cmd)
    setLines((prev) => [
      ...prev,
      { kind: 'in', text: cmd },
      ...out.map((text): Line => ({ kind: 'out', text })),
    ])
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    run(value)
    setValue('')
  }

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault()
      cursor.current = Math.max(0, cursor.current - 1)
      setValue(history.current[cursor.current] ?? '')
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      cursor.current = Math.min(history.current.length, cursor.current + 1)
      setValue(history.current[cursor.current] ?? '')
    }
  }

  return (
    <div className="term viz">
      <div className="term__bar">
        <span className="mono">rapidkv-demo</span>
        <span className="term__badge mono">simulated</span>
      </div>
      <div ref={screen} className="term__screen mono" role="log" aria-live="polite" aria-label="Terminal output" tabIndex={0}>
        {lines.map((l, i) => (
          <div key={i} className={`term__line term__line--${l.kind}`}>
            {l.kind === 'in' && <span className="term__prompt" aria-hidden="true">rapidkv&gt; </span>}
            {l.text}
          </div>
        ))}
      </div>
      <form className="term__form" onSubmit={onSubmit}>
        <label className="term__label mono" htmlFor="kv-input">
          rapidkv&gt;
        </label>
        <input
          id="kv-input"
          className="term__input mono"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={onKeyDown}
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          placeholder="SET key value"
        />
        <button type="submit" className="term__run">
          Run
        </button>
      </form>
      <div className="term__chips" role="group" aria-label="Example commands">
        {SUGGESTIONS.map((s) => (
          <button key={s} type="button" className="chip-btn mono" onClick={() => run(s)}>
            {s}
          </button>
        ))}
      </div>
    </div>
  )
}
