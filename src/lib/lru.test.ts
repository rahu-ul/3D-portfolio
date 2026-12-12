import { describe, expect, it } from 'vitest'
import { LRUCache } from './lru'

const clock = () => {
  let t = 1_000
  return { now: () => t, advance: (ms: number) => (t += ms) }
}

describe('LRUCache', () => {
  it('evicts the least recently used key when full', () => {
    const c = new LRUCache<number>(2)
    c.set('a', 1)
    c.set('b', 2)
    c.get('a') // a becomes most recent
    expect(c.set('c', 3)).toBe('b')
    expect(c.keys()).toEqual(['c', 'a'])
    expect(c.stats.evictions).toBe(1)
  })

  it('counts hits and misses and does not count peek', () => {
    const c = new LRUCache<number>(2)
    c.set('a', 1)
    c.get('a')
    c.get('zzz')
    c.peek('a')
    expect(c.stats).toMatchObject({ hits: 1, misses: 1 })
  })

  it('updating an existing key does not evict', () => {
    const c = new LRUCache<number>(2)
    c.set('a', 1)
    c.set('b', 2)
    expect(c.set('a', 9)).toBeNull()
    expect(c.get('a')).toBe(9)
    expect(c.size).toBe(2)
  })

  it('expires entries after their ttl', () => {
    const k = clock()
    const c = new LRUCache<string>(3, k.now)
    c.set('x', 'v', 1000)
    expect(c.get('x')).toBe('v')
    k.advance(1000)
    expect(c.get('x')).toBeUndefined()
    expect(c.stats.expirations).toBe(1)
  })

  it('purges expired entries before deciding to evict', () => {
    const k = clock()
    const c = new LRUCache<string>(2, k.now)
    c.set('old', '1', 500)
    c.set('keep', '2')
    k.advance(600)
    expect(c.set('new', '3')).toBeNull() // "old" had already expired, so nothing is evicted
    expect(c.keys().sort()).toEqual(['keep', 'new'])
  })

  it('rejects invalid capacity', () => {
    expect(() => new LRUCache(0)).toThrow(RangeError)
  })
})
