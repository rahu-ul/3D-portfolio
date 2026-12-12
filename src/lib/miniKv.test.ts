import { describe, expect, it } from 'vitest'
import { MiniKv, tokenize } from './miniKv'

const setup = () => {
  let t = 0
  const kv = new MiniKv(() => t, 3)
  return { kv, advance: (ms: number) => (t += ms) }
}

describe('MiniKv', () => {
  it('supports SET / GET / DEL', () => {
    const { kv } = setup()
    expect(kv.exec('SET user:1 rahul')).toEqual(['OK'])
    expect(kv.exec('GET user:1')).toEqual(['"rahul"'])
    expect(kv.exec('DEL user:1')).toEqual(['(integer) 1'])
    expect(kv.exec('GET user:1')).toEqual(['(nil)'])
  })

  it('handles EXPIRE and TTL with the clock', () => {
    const { kv, advance } = setup()
    kv.exec('SET k v')
    expect(kv.exec('TTL k')).toEqual(['(integer) -1'])
    expect(kv.exec('EXPIRE k 5')).toEqual(['(integer) 1'])
    expect(kv.exec('TTL k')).toEqual(['(integer) 5'])
    advance(5000)
    expect(kv.exec('GET k')).toEqual(['(nil)'])
    expect(kv.exec('TTL k')).toEqual(['(integer) -2'])
  })

  it('evicts the LRU key beyond capacity and reports it', () => {
    const { kv } = setup()
    kv.exec('SET a 1')
    kv.exec('SET b 2')
    kv.exec('SET c 3')
    kv.exec('GET a')
    const out = kv.exec('SET d 4')
    expect(out[0]).toBe('OK')
    expect(out[1]).toContain('"b"')
    expect(kv.exec('INFO').join('\n')).toContain('evicted_keys:1')
  })

  it('INFO reports session counters', () => {
    const { kv } = setup()
    kv.exec('SET a 1')
    kv.exec('GET a')
    kv.exec('GET missing')
    const info = kv.exec('INFO').join('\n')
    expect(info).toContain('keyspace_hits:1')
    expect(info).toContain('keyspace_misses:1')
  })

  it('reports errors for bad input', () => {
    const { kv } = setup()
    expect(kv.exec('NOPE')[0]).toMatch(/unknown command/)
    expect(kv.exec('SET onlykey')[0]).toMatch(/wrong number/)
    expect(kv.exec('EXPIRE a 0')[0]).toMatch(/positive/)
    expect(kv.exec('   ')).toEqual([])
  })

  it('tokenizes quoted values', () => {
    expect(tokenize('SET greeting "hello world"')).toEqual(['SET', 'greeting', 'hello world'])
  })
})
