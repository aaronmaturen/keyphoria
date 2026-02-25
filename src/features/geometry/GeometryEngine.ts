// ─────────────────────────────────────────────────────────────────────────────
// GeometryEngine — the central abstraction for all mesh generation.
//
// Implementations:
//   - PlaceholderEngine : demo sphere + arc placement
//   - SdfEngine         : marching cubes over implicit surfaces (current)
//   - Future: WASMEngine : native-speed via WASM module
//
// Rule: the main thread calls these methods. Heavy work must be delegated
// to a Worker — the engine is responsible for that delegation.
// ─────────────────────────────────────────────────────────────────────────────

import type * as THREE from 'three'
import type { Project } from '@/types'

/**
 * GeometryEngine is the plug point for all mesh computation strategies.
 *
 * Keyfield methods:
 *   generatePreview      — fast, synchronous, main-thread, low-resolution preview
 *   generatePrintMesh    — full-resolution, worker-delegated, returns Float32Array
 *
 * Case methods:
 *   generateCasePreview  — synchronous low-res preview of the case shell(s)
 *   generateCaseMesh     — worker-delegated high-res mesh for a specific part
 */
export interface GeometryEngine {
  // ── Keyfield ──────────────────────────────────────────────────────────────

  /**
   * Generate a lightweight preview geometry for real-time display.
   * Runs on the main thread. Must be fast (< 16ms target).
   */
  generatePreview(project: Project): THREE.BufferGeometry[]

  /**
   * Generate a full-resolution print mesh.
   * Must be non-blocking — delegates to a Worker.
   * Resolves with packed triangle buffer [x0,y0,z0, x1,y1,z1, …].
   */
  generatePrintMesh(project: Project): Promise<Float32Array>

  // ── Case ──────────────────────────────────────────────────────────────────

  /**
   * Generate a low-resolution case preview synchronously on the main thread.
   * Returns an empty array when caseSettings is absent or not yet supported.
   *
   * @param part  Which part(s) to generate: 'top', 'bottom', or 'both'.
   */
  generateCasePreview(project: Project, part: 'top' | 'bottom' | 'both'): THREE.BufferGeometry[]

  /**
   * Generate a high-resolution case mesh for the given part via Worker.
   * Returns a packed Float32Array of triangles suitable for STL export.
   *
   * @param part  'top' or 'bottom' — export one watertight part at a time.
   */
  generateCaseMesh(project: Project, part: 'top' | 'bottom'): Promise<Float32Array>
}
