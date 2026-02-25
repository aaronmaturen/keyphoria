// ─────────────────────────────────────────────────────────────────────────────
// Default layout generator
//
// Pure function: KeyboardSurface → KeyInstance[]
// Produces a sensible starting layout when the surface changes.
//
// No Three.js. No store imports. No side effects.
// ─────────────────────────────────────────────────────────────────────────────

import type { KeyboardSurface, KeyInstance, SphereSurface, PlaneSurface } from '@/types'
import { IDENTITY_TRANSFORM } from '@/types'

const DEFAULT_MODULE_ID = 'mx-1u'

/**
 * Generate a set of evenly-spaced key instances for a given surface.
 * Called when the user switches surfaces or resets the project.
 */
export function generateDefaultLayout(surface: KeyboardSurface): KeyInstance[] {
  if (surface.kind === 'sphere') return sphereLayout(surface)
  if (surface.kind === 'plane')  return planeLayout(surface)
  return []
}

// ── Spherical layout ──────────────────────────────────────────────────────────

function sphereLayout(surface: SphereSurface): KeyInstance[] {
  const COUNT    = 6
  const R        = surface.radius
  const arcSpan  = surface.arcSpan

  return Array.from({ length: COUNT }, (_, i) => {
    // Distribute keys evenly across the arc
    const t     = i / (COUNT - 1)
    const theta = -arcSpan / 2 + t * arcSpan

    // Position on sphere surface.
    // Convention: rotateY(θ) of (R,0,0) → (R·cosθ, 0, −R·sinθ)
    const position = {
      x:  R * Math.cos(theta),
      y:  0,
      z: -R * Math.sin(theta),
    }

    return {
      id:       crypto.randomUUID(),
      moduleId: DEFAULT_MODULE_ID,
      transform: {
        position,
        rotation: IDENTITY_TRANSFORM.rotation,
        scale:    IDENTITY_TRANSFORM.scale,
      },
      row:     0,
      col:     i,
      uWidth:  1,
      uHeight: 1,
    } satisfies KeyInstance
  })
}

// ── Planar layout ─────────────────────────────────────────────────────────────

function planeLayout(_surface: PlaneSurface): KeyInstance[] {
  const COUNT   = 6
  const spacing = 21   // 19.05mm = 1u + ~2mm gap
  const totalW  = (COUNT - 1) * spacing

  return Array.from({ length: COUNT }, (_, i) => {
    const x = -totalW / 2 + i * spacing

    return {
      id:       crypto.randomUUID(),
      moduleId: DEFAULT_MODULE_ID,
      transform: {
        position: { x, y: 0, z: 0 },
        rotation: IDENTITY_TRANSFORM.rotation,
        scale:    IDENTITY_TRANSFORM.scale,
      },
      row:     0,
      col:     i,
      uWidth:  1,
      uHeight: 1,
    } satisfies KeyInstance
  })
}

// ── Position helpers (re-exported for scene builder + panels) ─────────────────

/**
 * For a sphere surface: derive the arc angle (θ) from a key's world position.
 * Convention: pos = (R·cosθ, y, −R·sinθ)
 */
export function thetaFromPosition(x: number, z: number): number {
  return Math.atan2(-z, x)
}

/**
 * For a sphere surface: build the world position from θ and R.
 */
export function positionFromTheta(theta: number, radius: number, y = 0) {
  return {
    x:  radius * Math.cos(theta),
    y,
    z: -radius * Math.sin(theta),
  }
}
