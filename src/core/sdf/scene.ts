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
import { opSubtract, opSubtractAll, opUnion } from './operations'
import { tfTranslate, tfPlaceOnSphere } from './transforms'
import { thetaFromPosition } from '@/features/geometry/defaultLayout'
import { getEffectivePosition } from '@/features/geometry/layoutTransform'
import { type McResolution, adaptiveRes, uniformRes } from '@/core/mesh/marchingCubes'
import type { CaseBounds } from './case'
import { buildBottomShell, buildTopShell } from './case'

// ── Scene description ─────────────────────────────────────────────────────────

export interface SdfScene {
  /** The composed SDF for the entire scene */
  readonly sdf:       SdfFn
  /** Axis-aligned bounding box for marching cubes */
  readonly boundsMin: Vec3
  readonly boundsMax: Vec3
  /**
   * Per-axis voxel resolution for the synchronous preview pass.
   * Targets 4–5 cells across the 14.5mm MX socket — fast but recognisable.
   */
  readonly previewResolution: McResolution
  /**
   * Per-axis voxel resolution for the worker export pass.
   * Targets 10–12 cells across the socket — clean squares, print-quality.
   */
  readonly exportResolution: McResolution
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
    previewResolution: uniformRes(24),
    exportResolution:  uniformRes(48),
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

  const tolerance = project.exportSettings.socketTolerance ?? 0
  // Build one socket cutter per key instance
  const sockets = buildSphereSockets(project.instances, project.modules, project.layoutSettings, tolerance)

  const sdf = opSubtractAll(shell, sockets)
  const pad = R * 0.12

  const bMin = { x: -(R + pad), y: -(R + pad), z: -(R + pad) }
  const bMax = { x:  (R + pad), y:  (R + pad), z:  (R + pad) }
  return {
    sdf,
    boundsMin: bMin,
    boundsMax: bMax,
    // Sphere uses uniform grid — socket depth ≈ diameter at any angle
    previewResolution: adaptiveRes(bMin, bMax, 4, 96),   // ~4 cells/socket fast
    exportResolution:  adaptiveRes(bMin, bMax, 9, 192),  // ~9 cells/socket crisp
  }
}

function buildSphereSockets(
  instances: ReadonlyArray<KeyInstance>,
  modules:   ReadonlyArray<KeyModule>,
  settings:  import('@/types').LayoutSettings,
  tolerance: number,
): SdfFn[] {
  return instances.map((instance) => {
    const module  = modules.find((m) => m.id === instance.moduleId)
    const half    = socketHalfForModule(module)
    const pos     = getEffectivePosition(instance, settings)
    const theta   = thetaFromPosition(pos.x, pos.z)
    const box     = sdfBox(half)
    const socket  = tfPlaceOnSphere(pos, theta, box)
    // SDF offset: expanding the zero-crossing by `tolerance` mm loosens the fit
    return tolerance > 0 ? (p: Vec3) => socket(p) - tolerance : socket
  })
}

// ── Planar keyboard surface ───────────────────────────────────────────────────

/**
 * Build a tight bounding box around the actual key positions, ignoring the
 * nominal surface.width/depth.  This concentrates the marching-cubes resolution
 * budget on the geometry that matters instead of empty slab space.
 *
 * socketOuter = half-size of MX socket (7.25 mm) + case wall material (8 mm)
 * domainPad   = extra domain beyond the slab edge (gives MC a clean boundary)
 */
const SOCKET_OUTER = 7.25 + 8   // 15.25 mm — socket + wall
const DOMAIN_PAD   = 4           // mm extra beyond slab edge

function planarBounds(instances: ReadonlyArray<KeyInstance>, settings: import('@/types').LayoutSettings) {
  if (instances.length === 0) {
    // No keys — use a minimal default slab
    return { minX: -80, maxX: 80, minZ: -50, maxZ: 50, cx: 0, cz: 0 }
  }
  const positions = instances.map((inst) => getEffectivePosition(inst, settings))
  const xs = positions.map((p) => p.x)
  const zs = positions.map((p) => p.z)
  const minX = Math.min(...xs) - SOCKET_OUTER
  const maxX = Math.max(...xs) + SOCKET_OUTER
  const minZ = Math.min(...zs) - SOCKET_OUTER
  const maxZ = Math.max(...zs) + SOCKET_OUTER
  return {
    minX, maxX, minZ, maxZ,
    cx: (minX + maxX) / 2,
    cz: (minZ + maxZ) / 2,
  }
}

function buildPlanarScene(_surface: PlaneSurface, project: Project): SdfScene {
  const ht       = 4   // slab thickness half-extent (mm)
  const { instances, modules, layoutSettings } = project

  const b   = planarBounds(instances, layoutSettings)
  const slabHx = (b.maxX - b.minX) / 2
  const slabHz = (b.maxZ - b.minZ) / 2

  // Slab centred at the layout centre (usually ≈ origin for centred imports)
  const slab: SdfFn = (p) =>
    sdfBox({ x: slabHx, y: ht, z: slabHz })({ x: p.x - b.cx, y: p.y, z: p.z - b.cz })

  const tolerance = project.exportSettings.socketTolerance ?? 0
  const sockets = buildPlaneSockets(instances, modules, ht, layoutSettings, tolerance)
  const sdf     = opSubtractAll(slab, sockets)

  const bMin = { x: b.minX - DOMAIN_PAD, y: -(ht + DOMAIN_PAD), z: b.minZ - DOMAIN_PAD }
  const bMax = { x: b.maxX + DOMAIN_PAD, y:  (ht + DOMAIN_PAD), z: b.maxZ + DOMAIN_PAD }

  return {
    sdf,
    boundsMin: bMin,
    boundsMax: bMax,
    // Preview: 5 cells/socket — hexagons gone, squares recognisable, fast
    previewResolution: adaptiveRes(bMin, bMax, 5,  128),
    // Export:  12 cells/socket — clean sharp-cornered squares
    exportResolution:  adaptiveRes(bMin, bMax, 12, 256),
  }
}

function buildPlaneSockets(
  instances: ReadonlyArray<KeyInstance>,
  modules:   ReadonlyArray<KeyModule>,
  slabHalfH: number,
  settings:  import('@/types').LayoutSettings,
  tolerance: number,
): SdfFn[] {
  return instances.map((instance) => {
    const module      = modules.find((m) => m.id === instance.moduleId)
    const socketHalf  = socketHalfForModule(module)
    const half: Vec3  = { x: socketHalf.y, y: slabHalfH + 2, z: socketHalf.z }
    const pos         = getEffectivePosition(instance, settings)
    const socket      = tfTranslate({ x: pos.x, y: 0, z: pos.z }, sdfBox(half))
    return tolerance > 0 ? (p: Vec3) => socket(p) - tolerance : socket
  })
}

// ─────────────────────────────────────────────────────────────────────────────
// Case scene builder
// ─────────────────────────────────────────────────────────────────────────────

/** Half-thickness of the planar key plate in mm (matches buildPlanarScene). */
const PLATE_HALF_Y = 4

/**
 * Derive a CaseBounds from the project's key layout.
 * Returns null if the surface is not planar (case generation is planar-only in Phase 5).
 */
function caseBoundsFromProject(project: Project): CaseBounds | null {
  if (project.surface.kind !== 'plane') return null
  const { instances, layoutSettings } = project
  const b = planarBounds(instances, layoutSettings)
  return {
    cx:      b.cx,
    cz:      b.cz,
    hx:      (b.maxX - b.minX) / 2,
    hz:      (b.maxZ - b.minZ) / 2,
    plateHy: PLATE_HALF_Y,
  }
}

/**
 * Reconstruct the planar keyfield SDF (slab + socket cutouts).
 * Used by buildTopShell so the top plate has proper switch openings.
 */
function keyfieldSdf(project: Project, bounds: CaseBounds): SdfFn {
  const { instances, modules, layoutSettings } = project
  const { cx, cz, hx, hz, plateHy } = bounds
  const slab: SdfFn = (p) =>
    sdfBox({ x: hx, y: plateHy, z: hz })({ x: p.x - cx, y: p.y, z: p.z - cz })
  const tolerance = project.exportSettings.socketTolerance ?? 0
  const sockets   = buildPlaneSockets(instances, modules, plateHy, layoutSettings, tolerance)
  return opSubtractAll(slab, sockets)
}

/**
 * Build an SdfScene for a single case part: 'top', 'bottom', or their union.
 *
 * Returns null when the project surface is not planar (not supported yet).
 */
export function buildCasePart(
  project: Project,
  part: 'top' | 'bottom' | 'both',
): SdfScene | null {
  const cs = project.caseSettings
  if (!cs) return null

  const cb = caseBoundsFromProject(project)
  if (!cb) return null   // non-planar — not yet supported

  const { cx, cz, hx, hz, plateHy } = cb
  const { wallThickness, shellHeight, lidSeparationY, cornerRadius } = cs

  // ── Build individual part SDFs ────────────────────────────────────────────
  let sdf: SdfFn

  if (part === 'bottom') {
    sdf = buildBottomShell(cb, cs)
  } else if (part === 'top') {
    const kf = keyfieldSdf(project, cb)
    sdf = buildTopShell(kf, cb, cs)
  } else {
    // 'both' — preview union
    const bottom = buildBottomShell(cb, cs)
    const kf     = keyfieldSdf(project, cb)
    const top    = buildTopShell(kf, cb, cs)
    sdf = opUnion(bottom, top)
  }

  // ── Bounding box for marching cubes ──────────────────────────────────────
  // Covers both parts so the same bounds work for 'both' and either part.
  const pad    = DOMAIN_PAD + 2
  const caseXZ = Math.max(hx, hz) + wallThickness + cornerRadius
  const caseYHigh = plateHy + 2
  const caseYLow  = lidSeparationY - shellHeight - 2

  const bMin: Vec3 = { x: cx - caseXZ - pad, y: caseYLow  - pad, z: cz - caseXZ - pad }
  const bMax: Vec3 = { x: cx + caseXZ + pad, y: caseYHigh + pad, z: cz + caseXZ + pad }

  return {
    sdf,
    boundsMin: bMin,
    boundsMax: bMax,
    // Case has large flat surfaces — use socket pitch as feature size target
    previewResolution: adaptiveRes(bMin, bMax, 5,  160),
    exportResolution:  adaptiveRes(bMin, bMax, 14, 320),
  }
}

/**
 * Convenience wrapper: build the case scene according to project.caseSettings.exportPart.
 * Returns null if caseSettings is absent or the surface type is unsupported.
 */
export function buildCaseScene(project: Project): SdfScene | null {
  const part = project.caseSettings?.exportPart ?? 'both'
  return buildCasePart(project, part)
}
