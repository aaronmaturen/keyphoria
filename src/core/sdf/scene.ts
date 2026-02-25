// ─────────────────────────────────────────────────────────────────────────────
// SDF Scene builder
//
// Converts a serialisable Project into a composed SdfFn + bounding info.
// This is the bridge between the domain model and the geometry engine.
//
// No Three.js. No React. No UI state.
// Must be importable from both the main thread and a Worker.
// ─────────────────────────────────────────────────────────────────────────────

import type { Vec3 } from '@/types'
import type { Project, SphereSurface, PlaneSurface } from '@/types'
import type { SdfFn } from './types'
import { sdfSphere, sdfBox } from './primitives'
import { opSubtract, opSubtractAll } from './operations'
import { tfPlaceOnSphere } from './transforms'

// ── Scene description ─────────────────────────────────────────────────────────

export interface SdfScene {
  /** The composed SDF for the entire scene */
  readonly sdf: SdfFn
  /** Axis-aligned bounding box for marching cubes */
  readonly boundsMin: Vec3
  readonly boundsMax: Vec3
  /** Recommended grid resolution for interactive preview */
  readonly previewResolution: number
  /** Recommended grid resolution for print-quality export */
  readonly exportResolution: number
}

// ── Entry point ───────────────────────────────────────────────────────────────

export function buildSdfScene(project: Project): SdfScene {
  const { surface } = project

  if (surface.kind === 'sphere') {
    return buildSphericalScene(surface as SphereSurface)
  }

  if (surface.kind === 'plane') {
    return buildPlanarScene(surface as PlaneSurface)
  }

  // Fallback for 'custom' — single sphere
  return {
    sdf: sdfSphere(50),
    boundsMin: { x: -60, y: -60, z: -60 },
    boundsMax: { x:  60, y:  60, z:  60 },
    previewResolution: 24,
    exportResolution:  48,
  }
}

// ── Spherical keyboard surface ────────────────────────────────────────────────

function buildSphericalScene(surface: SphereSurface): SdfScene {
  const R         = surface.radius
  const arcSpan   = surface.arcSpan
  const thickness = 5   // mm wall thickness

  // Sphere shell = outer sphere subtract inner sphere
  const outerSphere = sdfSphere(R)
  const innerSphere = sdfSphere(R - thickness)
  const shell: SdfFn = (p) => opSubtract(outerSphere, innerSphere)(p)

  // MX-style key socket cutters
  // Each socket is a box (14.5mm square, 16mm deep) placed on the sphere surface
  // and oriented outward along the radial direction.
  const COUNT = 6
  const socketHalf: Vec3 = { x: 8, y: 7.25, z: 7.25 }
  const socketSdf   = sdfBox(socketHalf)

  const sockets: SdfFn[] = []

  for (let i = 0; i < COUNT; i++) {
    const t = i / (COUNT - 1)
    // theta: angle around Y axis
    const theta = -arcSpan / 2 + t * arcSpan

    // Key position on sphere surface — in our rotateY convention,
    // rotating (R,0,0) by theta gives (R·cos θ, 0, −R·sin θ)
    const keyPos: Vec3 = {
      x:  R * Math.cos(theta),
      y:  0,
      z: -R * Math.sin(theta),
    }

    // tfPlaceOnSphere: translate to keyPos then apply inverse rotateY(theta)
    // so the socket SDF is evaluated in the key's local frame where
    // the outward normal is the local +X axis.
    sockets.push(tfPlaceOnSphere(keyPos, theta, socketSdf))
  }

  const sdf = opSubtractAll(shell, sockets)

  const pad = R * 0.12  // 12% padding

  return {
    sdf,
    boundsMin: { x: -(R + pad), y: -(R + pad), z: -(R + pad) },
    boundsMax: { x:  (R + pad), y:  (R + pad), z:  (R + pad) },
    previewResolution: 28,
    exportResolution:  52,
  }
}

// ── Planar keyboard surface ───────────────────────────────────────────────────

function buildPlanarScene(surface: PlaneSurface): SdfScene {
  const hw = surface.width  / 2
  const hd = surface.depth  / 2
  const ht = 4  // 4mm slab thickness

  // Flat slab
  const slab: SdfFn = sdfBox({ x: hw, y: ht, z: hd })

  // 6 key socket cutters arranged in a row
  const COUNT   = 6
  const spacing = 21          // ~1u spacing (19.05mm + gap)
  const totalW  = (COUNT - 1) * spacing
  const socketH: Vec3 = { x: 7.25, y: ht + 2, z: 7.25 }
  const socketSdf = sdfBox(socketH)

  const sockets: SdfFn[] = []
  for (let i = 0; i < COUNT; i++) {
    const x = -totalW / 2 + i * spacing
    // inline translate — no nested closure
    const ox = x, oy = 0, oz = 0
    const s = socketSdf
    sockets.push(({ x: px, y: py, z: pz }) =>
      s({ x: px - ox, y: py - oy, z: pz - oz })
    )
  }

  const sdf = opSubtractAll(slab, sockets)

  return {
    sdf,
    boundsMin: { x: -(hw + 5), y: -(ht + 5), z: -(hd + 5) },
    boundsMax: { x:  (hw + 5), y:  (ht + 5), z:  (hd + 5) },
    previewResolution: 32,
    exportResolution:  56,
  }
}
