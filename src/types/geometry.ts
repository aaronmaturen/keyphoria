// ─────────────────────────────────────────────────────────────────────────────
// Geometry primitive types
// These describe 3D surfaces — intentionally decoupled from Three.js objects.
// ─────────────────────────────────────────────────────────────────────────────

export interface Vec3 {
  readonly x: number
  readonly y: number
  readonly z: number
}

export interface Quaternion {
  readonly x: number
  readonly y: number
  readonly z: number
  readonly w: number
}

export interface Transform {
  readonly position: Vec3
  readonly rotation: Quaternion
  readonly scale: Vec3
}

/** Identity transform helper */
export const IDENTITY_TRANSFORM: Transform = {
  position: { x: 0, y: 0, z: 0 },
  rotation: { x: 0, y: 0, z: 0, w: 1 },
  scale: { x: 1, y: 1, z: 1 },
}
