export type Vec3 = [number, number, number]

export interface ModuleNode {
  id: string
  kind: 'cube' | 'cylinder'
  position: Vec3
  /** cube: [w, h, d] · cylinder: [radius, height, _] */
  size: Vec3
  rotation: Vec3
  /** Base albedo of the metal (hex). */
  color: string
  /** Number of thin accent "data lanes" on the top face (cubes only). */
  lanes?: number
  float: { amp: number; speed: number; phase: number }
}

/**
 * The sculpture is a tiny distributed system: a client, a gateway, a command processor,
 * a store, a write-ahead log, a cache and a monitor. A single warm "request" travels the edges.
 */
export const NODES: ModuleNode[] = [
  { id: 'gateway', kind: 'cube', position: [0.15, 0.05, 0], size: [1.7, 1.7, 1.7], rotation: [0.52, 0.72, 0.18], color: '#323849', lanes: 2, float: { amp: 0.09, speed: 0.45, phase: 0 } },
  { id: 'client', kind: 'cube', position: [-2.15, 1.45, -0.9], size: [1.15, 1.15, 1.15], rotation: [0.3, -0.5, 0.2], color: '#2a3040', float: { amp: 0.07, speed: 0.6, phase: 1.3 } },
  { id: 'processor', kind: 'cylinder', position: [2.2, 0.75, -0.4], size: [0.42, 1.5, 0], rotation: [0.25, 0, -0.5], color: '#262b38', float: { amp: 0.08, speed: 0.5, phase: 2.4 } },
  { id: 'store', kind: 'cube', position: [1.45, -1.55, 0.5], size: [1.3, 1.3, 1.3], rotation: [0.35, 0.45, -0.15], color: '#2e3445', lanes: 1, float: { amp: 0.08, speed: 0.4, phase: 3.1 } },
  { id: 'log', kind: 'cylinder', position: [-1.55, -1.45, 0.35], size: [0.34, 1.25, 0], rotation: [-0.2, 0, 0.9], color: '#232835', float: { amp: 0.06, speed: 0.55, phase: 4.2 } },
  { id: 'cache', kind: 'cube', position: [-0.15, 1.95, -0.5], size: [0.55, 0.55, 0.55], rotation: [0.6, 0.4, 0.1], color: '#3a4154', float: { amp: 0.06, speed: 0.7, phase: 0.8 } },
  { id: 'monitor', kind: 'cube', position: [-2.55, -0.25, 0.55], size: [0.5, 0.5, 0.5], rotation: [0.2, 0.9, 0.4], color: '#2a3040', float: { amp: 0.05, speed: 0.65, phase: 5.0 } },
]

export const EDGES: [string, string][] = [
  ['client', 'gateway'],
  ['gateway', 'processor'],
  ['processor', 'store'],
  ['gateway', 'cache'],
  ['gateway', 'log'],
  ['store', 'log'],
  ['gateway', 'monitor'],
  ['cache', 'client'],
]

/** The glowing packet visits these nodes in order, then loops. */
export const PACKET_PATH: string[] = ['client', 'gateway', 'processor', 'store', 'log', 'gateway', 'client']

export const nodeById = (id: string): ModuleNode => {
  const n = NODES.find((x) => x.id === id)
  if (!n) throw new Error(`unknown node ${id}`)
  return n
}
