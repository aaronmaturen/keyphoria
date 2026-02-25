// ─────────────────────────────────────────────────────────────────────────────
// Layout transform utilities
//
// Pure functions: (KeyInstance, LayoutSettings) → effective world position.
// Used by BOTH the SDF scene builder and KeyboardScene hit meshes so
// the two rendering systems stay in sync without duplicating logic.
//
// No Three.js. No store. No side effects.
// ─────────────────────────────────────────────────────────────────────────────

import type { Vec3 }                      from '@/types'
import type { KeyInstance, LayoutSettings } from '@/types'

/** 1 key unit in mm (canonical: 19.05 mm) */
export const U_MM = 19.05

/**
 * Return the effective world-space position of a key instance after applying
 * global layout settings.
 *
 * Settings applied (plane surfaces):
 *   rowStagger  — shifts each row n by (n × rowStagger × U_MM) in X
 *   splitMode   — moves left/right halves apart by splitGap
 *
 * tentDeg is stored in settings but is not applied here — it requires a
 * full 3-D rotation of all socket positions and is deferred to Phase 5.
 *
 * For sphere surfaces the settings are no-ops; the sphere's curvature
 * provides the ergonomic geometry naturally.
 */
export function getEffectivePosition(
  instance: KeyInstance,
  settings: LayoutSettings,
): Vec3 {
  const base = instance.transform.position

  // Stagger: row n shifts right by n × rowStagger units
  const staggerX = instance.row * settings.rowStagger * U_MM

  // Split: move halves away from centre
  let splitX = 0
  if (settings.splitMode) {
    // Keys with positive base.x are on the right half, negative = left
    splitX = base.x >= 0
      ? settings.splitGap / 2
      : -settings.splitGap / 2
  }

  return {
    x: base.x + staggerX + splitX,
    y: base.y,
    z: base.z,
  }
}
