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
  readonly id:       string
  readonly moduleId: string
  readonly transform: Transform
  /** Row / column logical position for firmware generation */
  readonly row: number
  readonly col: number
  /**
   * Key size in key-units (1u = 19.05 mm).
   * Drives keycap clearance volumes and visual representation.
   * The switch socket cutout size is determined by switchType, not key size.
   */
  readonly uWidth:  number
  readonly uHeight: number
}

// ── Layout settings ───────────────────────────────────────────────────────────

/**
 * Global layout transforms applied on top of per-key instance positions.
 * These are view-layer transforms: they do not modify KeyInstance.transform;
 * geometry and hit-testing both route through getEffectivePosition().
 */
export interface LayoutSettings {
  /**
   * Per-row X stagger in key units.
   * Row n is shifted right by n × rowStagger × 19.05 mm.
   * Standard staggered: 0.25. Ortholinear: 0.
   */
  readonly rowStagger: number
  /**
   * Enable split-layout mode: left and right halves are offset along X.
   */
  readonly splitMode: boolean
  /**
   * Gap between split halves in mm (total — each half moves by half this value).
   */
  readonly splitGap: number
  /**
   * Tenting angle in degrees — stored for future implementation.
   * Positive = right edge raised.
   */
  readonly tentDeg: number
}

// ── Export settings ───────────────────────────────────────────────────────────

export interface ExportSettings {
  readonly format: 'stl-binary' | 'stl-ascii'
  /** Marching-cubes resolution for the export worker. */
  readonly resolution: 'draft' | 'standard' | 'fine'
  /** Include switch sockets in export */
  readonly includeSockets: boolean
  /** Include keycap clearance volumes */
  readonly includeClearance: boolean
  /**
   * Extra clearance added to every switch-socket cutout via SDF offset.
   * Positive = looser fit (switch drops in easily).
   * 0.0 = nominal dimensions; 0.1 mm is a sensible default for FFF printing.
   */
  readonly socketTolerance: number
  /**
   * When true, all active parts (keyfield + enabled case parts) are merged
   * into a single STL file on export instead of downloading separately.
   */
  readonly unifiedExport: boolean
}

// ── Case settings ─────────────────────────────────────────────────────────────

/** Which wall face a cutout pierces */
export type WallSide = 'front' | 'back' | 'left' | 'right'

/** Port-style cutout variants */
export type CaseCutoutKind = 'usb-c' | 'trrs'

/**
 * A single param-driven cutout through one of the case walls.
 * usb-c → 9 mm × 3.5 mm rectangular slot
 * trrs  → 6 mm diameter circular hole
 */
export interface CaseCutoutSpec {
  readonly kind:     CaseCutoutKind
  /** Which exterior face to cut through */
  readonly side:     WallSide
  /** Lateral offset along the chosen wall in mm (positive = rightward / rearward) */
  readonly offsetMm: number
  /** Vertical offset from the default port centre in mm */
  readonly riseFromFloorMm: number
}

/**
 * All parameters that govern the printed case surrounding the keyfield.
 * Pure data — no geometry code.  The SDF case builder consumes this.
 */
export interface CaseSettings {
  /** Side-wall thickness in mm */
  readonly wallThickness: number
  /** Bottom-floor thickness in mm */
  readonly floorThickness: number
  /**
   * Total exterior height of the bottom shell in mm,
   * measured from the bottom face to the lid split line.
   */
  readonly shellHeight: number
  /** Corner radius for the rounded case exterior in mm (0 = sharp corners) */
  readonly cornerRadius: number
  /**
   * Y coordinate (relative to the plate midplane = 0) where the top shell and
   * bottom shell are separated.  Negative = split below the plate midplane.
   * Typical value: 0 (split at midplane) or -(plateHalfThickness).
   */
  readonly lidSeparationY: number
  /** Radius of alignment-pin cylinders in mm */
  readonly pinRadius: number
  /** Height of alignment-pin cylinders in mm */
  readonly pinHeight: number
  /** When true, add M2 screw-boss standoffs + controller pocket to bottom shell */
  readonly includeControllerCavity: boolean
  /** Port cutouts to punch through the shell walls */
  readonly cutouts: ReadonlyArray<CaseCutoutSpec>
  /**
   * Controls which part(s) are rendered in the preview and written to STL.
   * 'both' produces a union for preview; each part is exported separately.
   */
  readonly exportPart: 'top' | 'bottom' | 'both'
  /** Show the case geometry in the 3-D viewport (replaces keyfield view) */
  readonly showInViewport: boolean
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

  readonly surface:        KeyboardSurface
  readonly modules:        ReadonlyArray<KeyModule>
  readonly instances:      ReadonlyArray<KeyInstance>
  readonly layoutSettings: LayoutSettings
  readonly exportSettings: ExportSettings
  /**
   * Optional — when present, case geometry (bottom shell + top plate) can be
   * previewed and exported.  Absent = keyfield-only mode.
   */
  readonly caseSettings?: CaseSettings
}
