import { CanvasTexture, SRGBColorSpace } from 'three'

function radial(stops: [number, string][], size = 256): CanvasTexture {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = size
  const ctx = canvas.getContext('2d')!
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2)
  for (const [o, c] of stops) g.addColorStop(o, c)
  ctx.fillStyle = g
  ctx.fillRect(0, 0, size, size)
  const tex = new CanvasTexture(canvas)
  tex.colorSpace = SRGBColorSpace
  return tex
}

/** Soft warm bloom used around the travelling packet (additive sprite). */
export const makeGlowTexture = () =>
  radial([
    [0, 'rgba(255,214,160,1)'],
    [0.12, 'rgba(255,170,90,0.75)'],
    [0.4, 'rgba(255,140,60,0.18)'],
    [1, 'rgba(255,120,40,0)'],
  ])

/** Pool of cool light on the floor (additive). */
export const makeFloorGlowTexture = () =>
  radial([
    [0, 'rgba(165,180,252,0.5)'],
    [0.5, 'rgba(165,180,252,0.12)'],
    [1, 'rgba(165,180,252,0)'],
  ])

/** Soft contact shadow (normal blending). */
export const makeShadowTexture = () =>
  radial([
    [0, 'rgba(0,0,0,0.85)'],
    [0.55, 'rgba(0,0,0,0.35)'],
    [1, 'rgba(0,0,0,0)'],
  ])
