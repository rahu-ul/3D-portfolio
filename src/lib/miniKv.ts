import { LRUCache } from './lru'

/**
 * A tiny in-browser key-value engine used by the portfolio's terminal demo.
 * It is a SIMULATION written for the website: it is not connected to RapidKV.
 * It mirrors the ideas RapidKV implements (command protocol, TTL expiry, LRU eviction)
 * so visitors can try them without installing anything.
 */
export const KV_CAPACITY = 8

export class MiniKv {
  private cache: LRUCache<string>
  private commands = 0
  private started: number

  constructor(
    private now: () => number = Date.now,
    readonly capacity = KV_CAPACITY,
  ) {
    this.cache = new LRUCache<string>(capacity, now)
    this.started = now()
  }

  exec(line: string): string[] {
    const parts = tokenize(line)
    if (parts.length === 0) return []
    const cmd = parts[0].toUpperCase()
    const args = parts.slice(1)
    this.commands++

    switch (cmd) {
      case 'PING':
        return ['PONG']
      case 'SET': {
        if (args.length < 2) return [err('wrong number of arguments for SET')]
        const [key, value, opt, secs] = args
        let ttlMs: number | undefined
        if (opt !== undefined) {
          const n = Number(secs)
          if (opt.toUpperCase() !== 'EX' || !Number.isInteger(n) || n < 1) return [err('syntax: SET key value [EX seconds]')]
          ttlMs = n * 1000
        }
        const evicted = this.cache.set(key, value, ttlMs)
        return evicted ? ['OK', `(evicted least recently used key "${evicted}")`] : ['OK']
      }
      case 'GET': {
        if (args.length !== 1) return [err('wrong number of arguments for GET')]
        const v = this.cache.get(args[0])
        return [v === undefined ? '(nil)' : `"${v}"`]
      }
      case 'DEL': {
        if (args.length < 1) return [err('wrong number of arguments for DEL')]
        let n = 0
        for (const k of args) if (this.cache.delete(k)) n++
        return [`(integer) ${n}`]
      }
      case 'EXISTS': {
        if (args.length !== 1) return [err('wrong number of arguments for EXISTS')]
        return [`(integer) ${this.cache.has(args[0]) ? 1 : 0}`]
      }
      case 'EXPIRE': {
        if (args.length !== 2) return [err('wrong number of arguments for EXPIRE')]
        const n = Number(args[1])
        if (!Number.isInteger(n) || n < 1) return [err('seconds must be a positive integer')]
        return [`(integer) ${this.cache.expire(args[0], n * 1000) ? 1 : 0}`]
      }
      case 'TTL': {
        if (args.length !== 1) return [err('wrong number of arguments for TTL')]
        const e = this.cache.peek(args[0])
        if (!e) return ['(integer) -2']
        if (e.expiresAt === null) return ['(integer) -1']
        return [`(integer) ${Math.max(0, Math.ceil((e.expiresAt - this.now()) / 1000))}`]
      }
      case 'KEYS':
        return this.cache.keys().length ? this.cache.keys().map((k, i) => `${i + 1}) "${k}"`) : ['(empty)']
      case 'DBSIZE':
        return [`(integer) ${this.cache.size}`]
      case 'FLUSHALL':
        this.cache.clear()
        return ['OK']
      case 'INFO': {
        const s = this.cache.stats
        return [
          '# Simulated session (this browser tab only)',
          `uptime_seconds:${Math.floor((this.now() - this.started) / 1000)}`,
          `commands_processed:${this.commands}`,
          `keys:${this.cache.size}`,
          `max_keys:${this.capacity}`,
          `keyspace_hits:${s.hits}`,
          `keyspace_misses:${s.misses}`,
          `evicted_keys:${s.evictions}`,
          `expired_keys:${s.expirations}`,
        ]
      }
      case 'HELP':
        return [
          'SET key value [EX seconds]   GET key   DEL key   EXISTS key',
          'EXPIRE key seconds   TTL key   KEYS   DBSIZE   FLUSHALL',
          'INFO   PING   HELP',
        ]
      default:
        this.commands--
        return [err(`unknown command '${parts[0]}'. Try HELP`)]
    }
  }
}

const err = (m: string) => `(error) ${m}`

/** Splits on whitespace but keeps "quoted strings" together. */
export function tokenize(line: string): string[] {
  const out: string[] = []
  const re = /"([^"]*)"|(\S+)/g
  let m: RegExpExecArray | null
  while ((m = re.exec(line.trim()))) out.push(m[1] ?? m[2])
  return out
}
