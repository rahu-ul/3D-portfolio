/** Verified against the resume PDF and the original portfolio (index.html: P, about()). */
export interface Metric {
  value: number
  decimals?: number
  suffix?: string
  label: string
  context: string
}

export const METRICS: Metric[] = [
  {
    value: 57956,
    label: 'operations per second',
    context: 'RapidKV benchmark — 50,000 operations, 25 concurrent clients.',
  },
  {
    value: 1.74,
    decimals: 2,
    suffix: ' ms',
    label: 'P99 latency',
    context: 'Same RapidKV benchmark run.',
  },
  {
    value: 600,
    suffix: '+',
    label: 'DSA problems solved',
    context: 'On LeetCode and other competitive platforms.',
  },
  {
    value: 2,
    label: 'merged open-source PRs',
    context: 'GSSoC 2025 — dark mode and responsive layouts for MannSakha Chatbot.',
  },
]
