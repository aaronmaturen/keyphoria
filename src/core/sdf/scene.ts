// ─────────────────────────────────────────────────────────────────────────────
// SDF Scene builder
//
// Converts a serialisable Project into a composed SdfFn + bounding info.
// Socket cutters are driven by project.instances — zero hardcoded geometry.
//
// No Three.js. No React. No UI state.
// Must be importable from both the main thread and a Worker.
// ─────────────────────────────────────────────────────────────────────────────

import type { Vec3 } from '@/types'
import type { Project, SphereSurface, PlaneSurface, KeyInstance, KeyModule } from '@/types'
import type { SdfFn } from './types'
import { sdfSphere, sdfBox } from './primitives'
import { opSubtract, opSubtractAll } from './operations'
import { tfTranslate, tfPlaceOnSphere } from './transforms'
import { thetaFromPosition } from '@/features/geometry/defaultLayout'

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

// ── Socket geometry constants ─────────────────────────────────────────────────

/** MX-style socket cut: 14.5mm square, 16mm deep (8mm each side of surface) */
const MX_SOCKET_HALF:   Vec3 = { x: 8,    y: 7.25, z: 7.25 }
/** Choc-style socket: slightly shallower */
const CHOC_SOCKET_HALF: Vec3 = { x: 6,    y: 7.25, z: 7.25 }

function socketHalfForModule(module: KeyModule | undefined): Vec3 {
  if (module?.switchType === 'choc') return CHOC_SOCKET_HALF
  return MX_SOCKET_HALF  // default = MX
}

// ── Entry point ───────────────────────────────────────────────────────────────

export function buildSdfScene(project: Project): SdfScene {
  const { surface } = project

  if (surface.kind === 'sphere') {
    return buildSphericalScene(surface as SphereSurface, project)
  }

  if (surface.kind === 'plane') {
    return buildPlanarScene(surface as PlaneSurface, project)
  }

  // Fallback for 'custom' — single sphere, no sockets
  return {
    sdf: sdfSphere(50),
    boundsMin: { x: -60, y: -60, z: -60 },
    boundsMax: { x:  60, y:  60, z:  60 },
    previewResolution: 24,
    exportResolution:  48,
  }
}

// ── Spherical keyboard surface ────────────────────────────────────────────────

function buildSphericalScene(surface: SphereSurface, project: Project): SdfScene {
  const R         = surface.radius
  const thickness = 5   // mm wall thickness

  // Shell = outer sphere subtract inner sphere
  const outerSphere = sdfSphere(R)
  const innerSphere = sdfSphere(R - thickness)
  const shell: SdfFn = (p) => opSubtract(outerSphere, innerSphere)(p)

  // Build one socket cutter per key instance
  const sockets = buildSphereSockets(project.instances, project.modules)

  const sdf = opSubtractAll(shell, sockets)
  const pad = R * 0.12

  return {
    sdf,
    boundsMin: { x: -(R + pad), y: -(R + pad), z: -(R + pad) },
    boundsMax: { x:  (R + pad), y:  (R + pad), z:  (R + pad) },
    previewResolution: 48,   // ~3.4 cells across socket — fast worker pass
    exportResolution:  96,   // ~5.2 cells across socket — consistent squares
  }
}

function buildSphereSockets(
  instances: ReadonlyArray<KeyInstance>,
  modules:   ReadonlyArray<KeyModule>,
): SdfFn[] {
  return instances.map((instance) => {
    const module = modules.find((m) => m.id === instance.moduleId)
    const half   = socketHalfForModule(module)
    const pos    = instance.transform.position
    // Derive the outward-facing angle from the key's world position
    const theta  = thetaFromPosition(pos.x, pos.z)
    return tfPlaceOnSphere(pos, theta, sdfBox(half))
  })
}

// ── Planar keyboard surface ───────────────────────────────────────────────────

function buildPlanarScene(surface: PlaneSurface, project: Project): SdfScene {
  const hw = surface.width / 2
  const hd = surface.depth / 2
  const ht = 4  // 4mm slab thickness

  const slab: SdfFn = sdfBox({ x: hw, y: ht, z: hd })

  const sockets = buildPlaneSockets(project.instances, project.modules, ht)

  const sdf = opSubtractAll(slab, sockets)

  return {
    sdf,
    boundsMin: { x: -(hw + 5), y: -(ht + 5), z: -(hd + 5) },
    boundsMax: { x:  (hw + 5), y:  (ht + 5), z:  (hd + 5) },
    previewResolution: 48,
    exportResolution:  96,
  }
}

function buildPlaneSockets(
  instances: ReadonlyArray<KeyInstance>,
  modules:   ReadonlyArray<KeyModule>,
  slabHalfH: number,
): SdfFn[] {
  return instances.map((instance) => {
    const module      = modules.find((m) => m.id === instance.moduleId)
    const socketHalf  = socketHalfForModule(module)
    const half: Vec3  = { x: socketHalf.y, y: slabHalfH + 2, z: socketHalf.z }
    const pos         = instance.transform.position
    // Plane socket: just translate — no rotation needed
    return tfTranslate({ x: pos.x, y: 0, z: pos.z }, sdfBox(half))
  })
}
