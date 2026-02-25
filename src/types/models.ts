// ─────────────────────────────────────────────────────────────────────────────
// Domain models — the core data types for Keyphoria.
//
// Design principles:
//   - All models are plain, serialisable data (no class instances)
//   - No Three.js references here — geometry code is separate
//   - Strongly typed discriminated unions for surface kinds
// ─────────────────────────────────────────────────────────────────────────────

import type { Transform } from './geometry'

// ── Surface ──────────────────────────────────────────────────────────────────

export interface PlaneSurface {
  readonly kind: 'plane'
  /** Width × depth in mm */
  readonly width: number
  readonly depth: number
}

export interface SphereSurface {
  readonly kind: 'sphere'
  /** Radius of the sphere in mm */
  readonly radius: number
  /** Angular span of usable keying area, in radians */
  readonly arcSpan: number
}

export interface CustomSurface {
  readonly kind: 'custom'
  /**
   * Opaque blob — will be resolved by the geometry engine.
   * Typed as unknown here; geometry layer casts appropriately.
   */
  readonly definition: unknown
}

export type KeyboardSurface = PlaneSurface | SphereSurface | CustomSurface

// ── Key module ───────────────────────────────────────────────────────────────

/**
 * A KeyModule is a reusable template for a single key socket.
 * It describes the physical shape and socket geometry of one key unit.
 */
export interface KeyModule {
  readonly id: string
  readonly name: string
  /** Size in key units (1u = 19.05 mm) */
  readonly widthU: number
  readonly heightU: number
  /** MX, Alps, Choc etc. — extensible string enum */
  readonly switchType: string
  /** Arbitrary metadata for future SDF-based parameters */
  readonly params: Record<string, number>
}

// ── Key instance ─────────────────────────────────────────────────────────────

/**
 * A KeyInstance is a specific placement of a KeyModule on a surface.
 * Instances reference modules by id — modules are the single source of truth
 * for geometry parameters.
 */
export interface KeyInstance {
  readonly id: string
  readonly moduleId: string
  readonly transform: Transform
  /** Row / column logical position for firmware generation */
  readonly row: number
  readonly col: number
}

// ── Export settings ───────────────────────────────────────────────────────────

export interface ExportSettings {
  readonly format: 'stl-binary' | 'stl-ascii'
  /** STL resolution — controls subdivision density */
  readonly resolution: 'draft' | 'standard' | 'fine'
  /** Include switch sockets in export */
  readonly includeSockets: boolean
  /** Include keycap clearance volumes */
  readonly includeClearance: boolean
}

// ── Project ───────────────────────────────────────────────────────────────────

/**
 * Project is the root document type for Keyphoria.
 * Everything needed to reproduce a keyboard geometry lives here.
 * It is fully serialisable.
 */
export interface Project {
  readonly id: string
  readonly name: string
  readonly createdAt: string   // ISO-8601
  readonly updatedAt: string   // ISO-8601

  readonly surface: KeyboardSurface
  readonly modules: ReadonlyArray<KeyModule>
  readonly instances: ReadonlyArray<KeyInstance>
  readonly exportSettings: ExportSettings
}
