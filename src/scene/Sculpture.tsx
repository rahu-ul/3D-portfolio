import { useEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { RoundedBox } from '@react-three/drei'
import {
  AdditiveBlending,
  Group,
  Mesh,
  PointLight,
  Quaternion,
  Vector3,
  MathUtils,
  type Texture,
} from 'three'
import { EDGES, NODES, PACKET_PATH, nodeById, type ModuleNode } from './graph'
import { makeFloorGlowTexture, makeGlowTexture, makeShadowTexture } from './textures'

interface Props {
  /** Animate (float, parallax, travelling packet). When false the scene renders a single still frame. */
  animated: boolean
  /** Pointer-driven rotation (desktop). On touch devices the sculpture drifts slowly instead. */
  followPointer: boolean
}

const UP = new Vector3(0, 1, 0)
const LEG = 1.15 // seconds a packet takes between nodes
const DWELL = 0.3 // seconds it pauses inside a node

export function Sculpture({ animated, followPointer }: Props) {
  const root = useRef<Group>(null)
  const orb = useRef<Group>(null)
  const light = useRef<PointLight>(null)
  const nodeRefs = useRef<Record<string, Group | null>>({})
  const pointer = useRef({ x: 0, y: 0 })
  const viewportWidth = useThree((s) => s.viewport.width)
  const invalidate = useThree((s) => s.invalidate)

  const textures = useMemo(
    () => ({ glow: makeGlowTexture(), floor: makeFloorGlowTexture(), shadow: makeShadowTexture() }),
    [],
  )
  useEffect(
    () => () => {
      Object.values(textures).forEach((t: Texture) => t.dispose())
    },
    [textures],
  )

  // Pointer anywhere on the page steers the sculpture; the visitor never has to hover the canvas.
  useEffect(() => {
    if (!animated || !followPointer) return
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [animated, followPointer])

  // Pre-compute the packet's leg end-points once.
  const path = useMemo(() => PACKET_PATH.map((id) => new Vector3(...nodeById(id).position)), [])

  const scale = Math.min(1.08, viewportWidth / 6.6)

  useFrame((state, delta) => {
    const g = root.current
    if (!g || !animated) return
    const t = state.clock.elapsedTime

    // Rotation target: pointer on desktop, gentle drift on touch.
    const tx = followPointer ? pointer.current.x * 0.42 : Math.sin(t * 0.18) * 0.38
    const ty = followPointer ? pointer.current.y * 0.2 : Math.cos(t * 0.15) * 0.1
    g.rotation.y = MathUtils.damp(g.rotation.y, -0.28 + tx, 2.6, delta)
    g.rotation.x = MathUtils.damp(g.rotation.x, 0.06 + ty, 2.6, delta)
    g.position.y = Math.sin(t * 0.5) * 0.08
    // Parallax: the whole sculpture slides a touch opposite to the pointer for depth.
    g.position.x = MathUtils.damp(g.position.x, followPointer ? -pointer.current.x * 0.18 : 0, 2.2, delta)

    // Per-node micro drift.
    for (const n of NODES) {
      const ref = nodeRefs.current[n.id]
      if (!ref) continue
      ref.position.y = n.position[1] + Math.sin(t * n.float.speed + n.float.phase) * n.float.amp
      ref.rotation.z = n.rotation[2] + Math.sin(t * n.float.speed * 0.6 + n.float.phase) * 0.03
    }

    // Travelling packet.
    const legCount = path.length - 1
    const cycle = legCount * (LEG + DWELL)
    const time = t % cycle
    const idx = Math.min(legCount - 1, Math.floor(time / (LEG + DWELL)))
    const local = time - idx * (LEG + DWELL)
    const u = MathUtils.smootherstep(Math.min(1, local / LEG), 0, 1)
    if (orb.current) orb.current.position.lerpVectors(path[idx], path[idx + 1], u)
    if (light.current) light.current.intensity = 15 + Math.sin(t * 3) * 1.2
  })

  // Reduced motion: draw one still frame, plus one after layout settles.
  useEffect(() => {
    if (animated) return
    invalidate()
    const id = window.setTimeout(invalidate, 250)
    return () => window.clearTimeout(id)
  }, [animated, invalidate, scale])

  return (
    <group ref={root} scale={scale} rotation={[0.06, -0.28, 0]}>
      {NODES.map((n) => (
        <group
          key={n.id}
          ref={(el) => {
            nodeRefs.current[n.id] = el
          }}
          position={n.position}
          rotation={n.rotation}
        >
          <ModuleMesh node={n} />
        </group>
      ))}

      {EDGES.map(([a, b]) => (
        <Edge key={`${a}-${b}`} from={nodeById(a).position} to={nodeById(b).position} />
      ))}

      {/* The "request": a warm packet with its own light, like the lamp in the reference image. */}
      <group ref={orb} position={nodeById(PACKET_PATH[0]).position}>
        <mesh>
          <sphereGeometry args={[0.11, 24, 24]} />
          <meshBasicMaterial color="#ffd9a8" toneMapped={false} />
        </mesh>
        <sprite scale={[1.5, 1.5, 1]}>
          <spriteMaterial map={textures.glow} blending={AdditiveBlending} depthWrite={false} transparent toneMapped={false} />
        </sprite>
        <pointLight ref={light} color="#ffa04d" intensity={15} distance={7} decay={2} />
      </group>

      {/* Floor pool of light + soft contact shadow. Pure textures: no shadow maps, no extra passes. */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0.1, -2.55, 0]} renderOrder={-2}>
        <planeGeometry args={[9, 9]} />
        <meshBasicMaterial map={textures.floor} transparent blending={AdditiveBlending} depthWrite={false} toneMapped={false} opacity={0.55} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0.2, -2.54, 0]} renderOrder={-1}>
        <planeGeometry args={[5.2, 3.4]} />
        <meshBasicMaterial map={textures.shadow} transparent depthWrite={false} toneMapped={false} opacity={0.8} />
      </mesh>
    </group>
  )
}

function ModuleMesh({ node }: { node: ModuleNode }) {
  const material = (
    <meshStandardMaterial color={node.color} metalness={0.92} roughness={0.3} envMapIntensity={1.05} />
  )
  if (node.kind === 'cylinder') {
    const [r, h] = node.size
    return (
      <mesh>
        <cylinderGeometry args={[r, r, h, 48, 1]} />
        {material}
      </mesh>
    )
  }
  const [w, h, d] = node.size
  const lanes = node.lanes ?? 0
  return (
    <>
      <RoundedBox args={[w, h, d]} radius={Math.min(w, h, d) * 0.045} smoothness={4} bevelSegments={3} creaseAngle={0.4}>
        {material}
      </RoundedBox>
      {Array.from({ length: lanes }).map((_, i) => (
        <mesh key={i} position={[0, h / 2 + 0.004, (i - (lanes - 1) / 2) * d * 0.22]}>
          <boxGeometry args={[w * 0.56, 0.012, d * 0.05]} />
          <meshBasicMaterial color="#A5B4FC" toneMapped={false} />
        </mesh>
      ))}
    </>
  )
}

function Edge({ from, to }: { from: [number, number, number]; to: [number, number, number] }) {
  const ref = useRef<Mesh>(null)
  const { mid, length, quat } = useMemo(() => {
    const a = new Vector3(...from)
    const b = new Vector3(...to)
    const dir = b.clone().sub(a)
    const len = dir.length()
    return {
      mid: a.clone().add(b).multiplyScalar(0.5),
      length: len,
      quat: new Quaternion().setFromUnitVectors(UP, dir.normalize()),
    }
  }, [from, to])
  return (
    <mesh ref={ref} position={mid} quaternion={quat}>
      <cylinderGeometry args={[0.012, 0.012, length, 6, 1]} />
      <meshBasicMaterial color="#A5B4FC" transparent opacity={0.4} toneMapped={false} />
    </mesh>
  )
}

