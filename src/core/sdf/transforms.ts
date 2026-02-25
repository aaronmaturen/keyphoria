// ─────────────────────────────────────────────────────────────────────────────
// SDF Transform utilities
//
// Convention: transforms work by mapping the evaluation point p into the
// SDF's local frame (inverse transform), then evaluating. This is the standard
// SDF transform pattern:
//   tfTranslate(offset, sdf)(p) = sdf(p - offset)
//   tfRotateY(angle, sdf)(p)    = sdf(rotY(-angle, p))
//
// trig values (sin/cos) are captured once in the closure — not recomputed
// per sample. This matters in the marching cubes inner loop.
// ─────────────────────────────────────────────────────────────────────────────

import type { Vec3 } from '@/types'
import type { SdfFn } from './types'

// ── Translation ───────────────────────────────────────────────────────────────

export function tfTranslate(offset: Vec3, sdf: SdfFn): SdfFn {
  const { x: ox, y: oy, z: oz } = offset
  return ({ x, y, z }) => sdf({ x: x - ox, y: y - oy, z: z - oz })
}

// ── Rotation around X axis ────────────────────────────────────────────────────

export function tfRotateX(angle: number, sdf: SdfFn): SdfFn {
  const c = Math.cos(-angle)
  const s = Math.sin(-angle)
  return ({ x, y, z }) => sdf({ x, y: c * y - s * z, z: s * y + c * z })
}

// ── Rotation around Y axis ────────────────────────────────────────────────────

export function tfRotateY(angle: number, sdf: SdfFn): SdfFn {
  const c = Math.cos(-angle)
  const s = Math.sin(-angle)
  return ({ x, y, z }) => sdf({ x: c * x + s * z, y, z: -s * x + c * z })
}

// ── Rotation around Z axis ────────────────────────────────────────────────────

export function tfRotateZ(angle: number, sdf: SdfFn): SdfFn {
  const c = Math.cos(-angle)
  const s = Math.sin(-angle)
  return ({ x, y, z }) => sdf({ x: c * x - s * y, y: s * x + c * y, z })
}

// ── Uniform scale ─────────────────────────────────────────────────────────────

/**
 * Scale the SDF by a uniform factor.
 * The distance value is multiplied by factor to preserve metric correctness.
 */
export function tfScale(factor: number, sdf: SdfFn): SdfFn {
  const inv = 1 / factor
  return ({ x, y, z }) => sdf({ x: x * inv, y: y * inv, z: z * inv }) * factor
}

// ── Compose translate + rotateY (common in key socket placement) ───────────────

/**
 * Apply translate then rotateY in a single closure — avoids two nested
 * function calls and two Vec3 allocations in the hot marching cubes loop.
 *
 * Equivalent to: tfTranslate(pos, tfRotateY(angle, sdf))
 */
export function tfPlaceOnSphere(
  pos: Vec3,
  angle: number,
  sdf: SdfFn
): SdfFn {
  const c = Math.cos(-angle)
  const s = Math.sin(-angle)
  const { x: px, y: py, z: pz } = pos
  return ({ x, y, z }) => {
    const dx = x - px
    const dy = y - py
    const dz = z - pz
    return sdf({ x: c * dx + s * dz, y: dy, z: -s * dx + c * dz })
  }
}
