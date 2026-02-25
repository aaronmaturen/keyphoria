// ─────────────────────────────────────────────────────────────────────────────
// KLE → KeyInstance converter
//
// Pure function: (KleLayout, KeyboardSurface) → KeyInstance[]
// No store access. No Three.js. No side effects.
//
// Coordinate mapping:
//   KLE x (key units, left→right)  →  3D world X   (× 19.05 mm, centred)
//   KLE y (key units, top→bottom)  →  3D world Z   (× 19.05 mm, centred)
//   3D world Y = 0 for all flat-surface keys
//
// Sphere surface: KLE x linearly maps to arc angle θ; KLE y is ignored
//   (future: could map to φ/elevation for multi-row spherical layouts).
// ─────────────────────────────────────────────────────────────────────────────

import type { KeyInstance, KeyboardSurface, SphereSurface, PlaneSurface } from '@/types'
import { IDENTITY_TRANSFORM } from '@/types'
import type { KleLayout, KleKey } from './types'
import { positionFromTheta } from '@/features/geometry/defaultLayout'

/** 1 key unit in mm */
export const U_MM = 19.05

const DEFAULT_MODULE_ID = 'mx-1u'

// ── Entry point ───────────────────────────────────────────────────────────────

/**
 * Convert a parsed KleLayout into an array of KeyInstances for the given surface.
 *
 * For plane surfaces: KLE x/y → centred world X/Z.
 * For sphere surfaces: KLE x → arc angle θ; y rows are ignored (single arc).
 */
export function kleToInstances(
  layout:  KleLayout,
  surface: KeyboardSurface,
): KeyInstance[] {
  if (layout.keys.length === 0) return []

  if (surface.kind === 'plane') {
    return convertToPlane(layout, surface as PlaneSurface)
  }

  if (surface.kind === 'sphere') {
    return convertToSphere(layout, surface as SphereSurface)
  }

  // Custom / fallback — use plane mapping without bounds
  return convertToPlane(layout, { kind: 'plane', width: 600, depth: 300 })
}

// ── Plane conversion ──────────────────────────────────────────────────────────

function convertToPlane(layout: KleLayout, _surface: PlaneSurface): KeyInstance[] {
  const physical = layout.keys.map(physicalPosition)

  // Centre the layout around the origin
  const allX = physical.map((p) => p.x)
  const allZ = physical.map((p) => p.z)
  const cx   = (Math.min(...allX) + Math.max(...allX)) / 2
  const cz   = (Math.min(...allZ) + Math.max(...allZ)) / 2

  return layout.keys.map((key, i) => {
    const p = physical[i]!
    return {
      id:       crypto.randomUUID(),
      moduleId: DEFAULT_MODULE_ID,
      transform: {
        position: { x: p.x - cx, y: 0, z: p.z - cz },
        rotation: IDENTITY_TRANSFORM.rotation,
        scale:    IDENTITY_TRANSFORM.scale,
      },
      row:     key.row,
      col:     key.col,
      uWidth:  key.w,
      uHeight: key.h,
    }
  })
}

// ── Sphere conversion ─────────────────────────────────────────────────────────

function convertToSphere(layout: KleLayout, surface: SphereSurface): KeyInstance[] {
  const { keys }    = layout
  const allX        = keys.map((k) => k.x)
  const minX        = Math.min(...allX)
  const maxX        = Math.max(...allX)
  const xRange      = maxX - minX || 1  // guard division by zero

  return keys.map((key) => {
    // Linearly map KLE x span to arc angle span
    const t     = (key.x - minX) / xRange                   // 0..1
    const theta = -surface.arcSpan / 2 + t * surface.arcSpan

    return {
      id:       crypto.randomUUID(),
      moduleId: DEFAULT_MODULE_ID,
      transform: {
        position: positionFromTheta(theta, surface.radius, 0),
        rotation: IDENTITY_TRANSFORM.rotation,
        scale:    IDENTITY_TRANSFORM.scale,
      },
      row:     key.row,
      col:     key.col,
      uWidth:  key.w,
      uHeight: key.h,
    }
  })
}

// ── Physical position helper ──────────────────────────────────────────────────

/**
 * Compute the physical (world-space) centre of a key in mm, accounting for
 * any KLE rotation around its cluster origin.
 *
 * KLE stores cursor positions BEFORE rotation; we must rotate to get the
 * actual physical location of the key.
 *
 * Returns { x, z } in mm (y = 0 for flat layouts).
 */
function physicalPosition(key: KleKey): { x: number; z: number } {
  const xMm  = key.x  * U_MM
  const yMm  = key.y  * U_MM    // KLE y → our Z
  const rxMm = key.rx * U_MM
  const ryMm = key.ry * U_MM

  if (key.r === 0) {
    return { x: xMm, z: yMm }
  }

  // Rotate (xMm, yMm) around (rxMm, ryMm) by key.r degrees (CCW = positive)
  const rad  = key.r * (Math.PI / 180)
  const dx   = xMm  - rxMm
  const dy   = yMm  - ryMm
  const rotX = dx * Math.cos(rad) - dy * Math.sin(rad)
  const rotY = dx * Math.sin(rad) + dy * Math.cos(rad)

  return { x: rxMm + rotX, z: ryMm + rotY }
}
