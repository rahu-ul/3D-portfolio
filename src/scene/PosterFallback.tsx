/**
 * Static stand-in for the 3D sculpture: shown while the WebGL chunk loads, when WebGL is
 * unavailable, or if the GL context fails. Pure SVG, so it costs almost nothing.
 */
const top = '#3b4255'
const left = '#262b39'
const right = '#171a24'

function Cube({ x, y, s }: { x: number; y: number; s: number }) {
  const w = s * 0.866
  const h = s * 0.5
  const pt = (px: number, py: number) => `${px},${py}`
  return (
    <g>
      <polygon points={[pt(x, y - s), pt(x + w, y - s + h), pt(x, y - s + 2 * h), pt(x - w, y - s + h)].join(' ')} fill={top} />
      <polygon points={[pt(x - w, y - s + h), pt(x, y - s + 2 * h), pt(x, y + 2 * h), pt(x - w, y + h)].join(' ')} fill={left} />
      <polygon points={[pt(x + w, y - s + h), pt(x, y - s + 2 * h), pt(x, y + 2 * h), pt(x + w, y + h)].join(' ')} fill={right} />
      <polyline points={[pt(x - w, y - s + h), pt(x, y - s + 2 * h), pt(x + w, y - s + h)].join(' ')} stroke="#A5B4FC" strokeOpacity="0.35" fill="none" />
    </g>
  )
}

export function PosterFallback() {
  return (
    <svg className="poster" viewBox="0 0 520 560" role="img" aria-label="Abstract illustration of connected metallic modules">
      <defs>
        <radialGradient id="ember" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#ffd9a8" />
          <stop offset="0.25" stopColor="#ffa04d" stopOpacity="0.8" />
          <stop offset="1" stopColor="#ff7a2a" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="floor" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#A5B4FC" stopOpacity="0.22" />
          <stop offset="1" stopColor="#A5B4FC" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="270" cy="500" rx="210" ry="40" fill="url(#floor)" />
      <g stroke="#A5B4FC" strokeOpacity="0.4" strokeWidth="1.2">
        <line x1="150" y1="170" x2="270" y2="280" />
        <line x1="270" y1="280" x2="390" y2="250" />
        <line x1="270" y1="280" x2="330" y2="410" />
        <line x1="270" y1="280" x2="170" y2="390" />
      </g>
      <Cube x={150} y={150} s={56} />
      <Cube x={270} y={250} s={86} />
      <Cube x={340} y={390} s={64} />
      <Cube x={175} y={370} s={34} />
      <circle cx="220" cy="215" r="34" fill="url(#ember)" />
      <circle cx="220" cy="215" r="6" fill="#ffe7c7" />
    </svg>
  )
}
