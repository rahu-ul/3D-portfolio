export interface CacheEntry<V> {
  key: string
  value: V
  /** Epoch ms, or null when the entry never expires. */
  expiresAt: number | null
  /** Epoch ms when the entry was written (used to draw TTL progress). */
  storedAt: number
}

export interface CacheStats {
  hits: number
  misses: number
  evictions: number
  expirations: number
}

/**
 * Least-recently-used cache with optional per-entry TTL.
 * Map preserves insertion order, so the first key is always the least recently used.
 * The clock is injectable to keep tests deterministic.
 */
export class LRUCache<V> {
  private map = new Map<string, CacheEntry<V>>()
  readonly stats: CacheStats = { hits: 0, misses: 0, evictions: 0, expirations: 0 }

  constructor(
    readonly capacity: number,
    private now: () => number = Date.now,
  ) {
    if (!Number.isInteger(capacity) || capacity < 1) throw new RangeError('capacity must be a positive integer')
  }

  get size(): number {
    this.purgeExpired()
    return this.map.size
  }

  /** Read and mark as most recently used. Counts a hit or a miss. */
  get(key: string): V | undefined {
    const entry = this.live(key)
    if (!entry) {
      this.stats.misses++
      return undefined
    }
    this.map.delete(key)
    this.map.set(key, entry)
    this.stats.hits++
    return entry.value
  }

  /** Read without touching recency or hit/miss counters. */
  peek(key: string): CacheEntry<V> | undefined {
    return this.live(key)
  }

  has(key: string): boolean {
    return this.live(key) !== undefined
  }

  /** Insert or update. Returns the key that was evicted to make room, if any. */
  set(key: string, value: V, ttlMs?: number): string | null {
    this.purgeExpired()
    let evicted: string | null = null
    if (this.map.has(key)) {
      this.map.delete(key)
    } else if (this.map.size >= this.capacity) {
      const oldest = this.map.keys().next().value as string
      this.map.delete(oldest)
      this.stats.evictions++
      evicted = oldest
    }
    const t = this.now()
    this.map.set(key, { key, value, storedAt: t, expiresAt: ttlMs === undefined ? null : t + ttlMs })
    return evicted
  }

  /** Update only the expiry of an existing key. */
  expire(key: string, ttlMs: number | null): boolean {
    const entry = this.live(key)
    if (!entry) return false
    entry.expiresAt = ttlMs === null ? null : this.now() + ttlMs
    return true
  }

  delete(key: string): boolean {
    this.purgeExpired()
    return this.map.delete(key)
  }

  clear(): void {
    this.map.clear()
  }

  /** Zero the hit / miss / eviction / expiration counters. */
  resetStats(): void {
    this.stats.hits = this.stats.misses = this.stats.evictions = this.stats.expirations = 0
  }

  /** Drop every expired entry and return their keys. */
  purgeExpired(): string[] {
    const t = this.now()
    const gone: string[] = []
    for (const [key, entry] of this.map) {
      if (entry.expiresAt !== null && entry.expiresAt <= t) {
        this.map.delete(key)
        this.stats.expirations++
        gone.push(key)
      }
    }
    return gone
  }

  /** Entries ordered from most to least recently used. */
  entries(): CacheEntry<V>[] {
    this.purgeExpired()
    return [...this.map.values()].reverse()
  }

  keys(): string[] {
    return this.entries().map((e) => e.key)
  }

  private live(key: string): CacheEntry<V> | undefined {
    const entry = this.map.get(key)
    if (!entry) return undefined
    if (entry.expiresAt !== null && entry.expiresAt <= this.now()) {
      this.map.delete(key)
      this.stats.expirations++
      return undefined
    }
    return entry
  }
}
