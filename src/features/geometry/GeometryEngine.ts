// ─────────────────────────────────────────────────────────────────────────────
// GeometryEngine — the central abstraction for all mesh generation.
//
// This interface is the contract between the UI/state layer and the actual
// geometry computation. Implementations:
//   - PlaceholderEngine  : demo sphere + arc placement
//   - Future: SDFEngine  : marching cubes over implicit surfaces
//   - Future: WASMEngine : native-speed computation via WASM module
//
// Rule: the main thread calls these methods. Heavy work must be delegated
// to a Worker — the engine is responsible for that delegation.
// ─────────────────────────────────────────────────────────────────────────────

import type * as THREE from 'three'
import type { Project } from '@/types'

/**
 * GeometryEngine is the plug point for all mesh computation strategies.
 *
 * `generatePreview` — fast, approximate — runs synchronously on main thread
 *   to produce Three.js BufferGeometry objects suitable for real-time preview.
 *
 * `generatePrintMesh` — full-resolution — MUST delegate to a Worker.
 *   Returns a packed Float32Array of triangles: [x0,y0,z0, x1,y1,z1, x2,y2,z2, …]
 *   Caller converts to STL via the export pipeline.
 */
export interface GeometryEngine {
  /**
   * Generate a lightweight preview geometry for real-time display.
   * Runs on the main thread. Must be fast (< 16ms target).
   */
  generatePreview(project: Project): THREE.BufferGeometry[]

  /**
   * Generate a full-resolution print mesh.
   * Must be non-blocking — implementation delegates to Worker.
   * Resolves with packed triangle buffer [x0,y0,z0, x1,y1,z1, …].
   */
  generatePrintMesh(project: Project): Promise<Float32Array>
}
