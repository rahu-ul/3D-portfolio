import { useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { Environment, Lightformer, PerformanceMonitor } from '@react-three/drei'
import { Sculpture } from './Sculpture'

interface Props {
  /** True while the hero is on screen and the tab is visible. Rendering pauses otherwise. */
  active: boolean
  reducedMotion: boolean
  coarsePointer: boolean
  onReady: () => void
}

/** Default export so it can be lazy-loaded; keeps three.js out of the first paint. */
export default function HeroScene({ active, reducedMotion, coarsePointer, onReady }: Props) {
  const maxDpr = coarsePointer ? 1.5 : 2
  const [dpr, setDpr] = useState(Math.min(maxDpr, typeof window === 'undefined' ? 1 : window.devicePixelRatio))
  const animated = !reducedMotion

  return (
    <Canvas
      frameloop={animated ? (active ? 'always' : 'never') : 'demand'}
      dpr={dpr}
      camera={{ position: [0, 0.35, 12.5], fov: 30, near: 0.1, far: 60 }}
      gl={{ antialias: !coarsePointer, alpha: true, powerPreference: 'high-performance' }}
      onCreated={({ gl }) => {
        gl.setClearAlpha(0)
        gl.toneMappingExposure = 1.05
        onReady()
      }}
      aria-hidden="true"
    >
      {/* Lowers pixel ratio automatically if frames start dropping, and restores it if they recover. */}
      <PerformanceMonitor
        onChange={({ factor }) => setDpr(Math.min(maxDpr, Math.max(0.85, 0.85 + factor * (maxDpr - 0.85))))}
        flipflops={3}
      />

      <ambientLight intensity={0.18} />
      <directionalLight position={[-4, 6, 5]} intensity={0.9} color="#b8c4ff" />
      <directionalLight position={[5, 1, -4]} intensity={0.8} color="#A5B4FC" />

      {/* Procedural studio environment: no HDR download, rendered once. */}
      <Environment resolution={256} frames={1} environmentIntensity={0.9}>
        <Lightformer form="rect" intensity={2.4} color="#dfe6ff" position={[0, 6, 4]} scale={[12, 3, 1]} />
        <Lightformer form="rect" intensity={1.4} color="#A5B4FC" position={[-6, 1, 2]} scale={[2, 8, 1]} />
        <Lightformer form="rect" intensity={1.8} color="#ffb877" position={[6, -1, 3]} scale={[1.5, 6, 1]} />
        <Lightformer form="ring" intensity={1.2} color="#ffffff" position={[0, -5, 2]} scale={6} />
      </Environment>

      <Sculpture animated={animated} followPointer={!coarsePointer} />
    </Canvas>
  )
}
