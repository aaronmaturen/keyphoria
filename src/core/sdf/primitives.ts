// ─────────────────────────────────────────────────────────────────────────────
// SDF Primitives — Inigo Quilez formulations
// All functions are factories: they take shape parameters and return an SdfFn.
// No Three.js. No state. Pure math.
// ─────────────────────────────────────────────────────────────────────────────

import type { Vec3 } from '@/types'
import type { SdfFn } from './types'

// ── Sphere ────────────────────────────────────────────────────────────────────

export function sdfSphere(radius: number): SdfFn {
  return ({ x, y, z }) => Math.sqrt(x * x + y * y + z * z) - radius
}

// ── Axis-aligned box ──────────────────────────────────────────────────────────

export function sdfBox(halfExtents: Vec3): SdfFn {
  const { x: hx, y: hy, z: hz } = halfExtents
  return ({ x, y, z }) => {
    const qx = Math.abs(x) - hx
    const qy = Math.abs(y) - hy
    const qz = Math.abs(z) - hz
    const ex = Math.max(qx, 0)
    const ey = Math.max(qy, 0)
    const ez = Math.max(qz, 0)
    return Math.sqrt(ex * ex + ey * ey + ez * ez) +
      Math.min(Math.max(qx, Math.max(qy, qz)), 0)
  }
}

// ── Rounded box ───────────────────────────────────────────────────────────────

export function sdfRoundedBox(halfExtents: Vec3, cornerRadius: number): SdfFn {
  const { x: hx, y: hy, z: hz } = halfExtents
  const r = cornerRadius
  return ({ x, y, z }) => {
    const qx = Math.abs(x) - hx + r
    const qy = Math.abs(y) - hy + r
    const qz = Math.abs(z) - hz + r
    const ex = Math.max(qx, 0)
    const ey = Math.max(qy, 0)
    const ez = Math.max(qz, 0)
    return Math.sqrt(ex * ex + ey * ey + ez * ez) +
      Math.min(Math.max(qx, Math.max(qy, qz)), 0) - r
  }
}

// ── Cylinder (axis-aligned along Y) ──────────────────────────────────────────

export function sdfCylinder(radius: number, halfHeight: number): SdfFn {
  return ({ x, y, z }) => {
    const dx = Math.sqrt(x * x + z * z) - radius
    const dy = Math.abs(y) - halfHeight
    return Math.min(Math.max(dx, dy), 0) +
      Math.sqrt(Math.max(dx, 0) ** 2 + Math.max(dy, 0) ** 2)
  }
}

// ── Cylinder (axis-aligned along Z) ───────────────────────────────────────────

/** Cylinder whose long axis runs along Z (for front/back wall cutouts). */
export function sdfCylinderZ(radius: number, halfDepth: number): SdfFn {
  return ({ x, y, z }) => {
    const dr = Math.sqrt(x * x + y * y) - radius
    const dz = Math.abs(z) - halfDepth
    return Math.min(Math.max(dr, dz), 0) +
      Math.sqrt(Math.max(dr, 0) ** 2 + Math.max(dz, 0) ** 2)
  }
}

// ── Cylinder (axis-aligned along X) ───────────────────────────────────────────

/** Cylinder whose long axis runs along X (for left/right wall cutouts). */
export function sdfCylinderX(radius: number, halfWidth: number): SdfFn {
  return ({ x, y, z }) => {
    const dr = Math.sqrt(y * y + z * z) - radius
    const dx = Math.abs(x) - halfWidth
    return Math.min(Math.max(dr, dx), 0) +
      Math.sqrt(Math.max(dr, 0) ** 2 + Math.max(dx, 0) ** 2)
  }
}

// ── Half-spaces ───────────────────────────────────────────────────────────────

/**
 * Returns an SdfFn that is negative (inside) for all points where y ≥ threshold.
 * Used to clip geometry above a horizontal plane.
 */
export function sdfHalfSpaceAbove(threshold: number): SdfFn {
  return ({ y }) => threshold - y
}

/**
 * Returns an SdfFn that is negative (inside) for all points where y ≤ threshold.
 * Used to clip geometry below a horizontal plane.
 */
export function sdfHalfSpaceBelow(threshold: number): SdfFn {
  return ({ y }) => y - threshold
}
