// ─────────────────────────────────────────────────────────────────────────────
// Export diagnostics — pure functions, no side effects, no UI imports
//
// Derives triangle count, binary STL file size, and a rough FFF print-time
// estimate from a packed triangle Float32Array.
//
// The print-time estimate is intentionally rough (±50 %) and must be labelled
// as such in any UI that surfaces it.  It assumes:
//   • FDM / FFF printer at typical hobby settings
//   • 60 mm/s print speed, 0.40 mm line width, 0.20 mm layer height
//   • Volumetric throughput ≈ 17,280 mm³/hr
//   • Effective fill fraction ≈ 40 % of bounding-box volume
//     (accounts for internal voids, sockets, infill < 100 %)
// ─────────────────────────────────────────────────────────────────────────────

// ── Constants ─────────────────────────────────────────────────────────────────

/** Binary STL header + triangle-count preamble */
const STL_HEADER_BYTES = 84

/** Bytes per triangle in binary STL (12 normal + 36 verts + 2 attr) */
const STL_BYTES_PER_TRI = 50

/** Estimated FFF throughput in mm³ / hr at typical hobby settings */
const PRINT_RATE_MM3_PER_HR = 17_280

/** Fraction of bounding-box volume we assume is solid printed material */
const FILL_FRACTION = 0.40

// ── Types ─────────────────────────────────────────────────────────────────────

export interface ExportDiagnostics {
  /** Number of triangles in the mesh */
  triCount: number
  /** Exact binary STL file size in bytes */
  fileSizeBytes: number
  /**
   * Rough FFF print-time estimate in whole minutes.
   * Always ≥ 1.  Label as "~X min" or "~Xh Ym" in the UI and include a
   * note that it is a rough estimate.
   */
  estimatedMinutes: number
}

// ── Public API ────────────────────────────────────────────────────────────────

/**
 * Compute diagnostics from a packed triangle buffer.
 *
 * @param triangles  Flat Float32Array [x0,y0,z0, x1,y1,z1, x2,y2,z2, …]
 */
export function computeDiagnostics(triangles: Float32Array): ExportDiagnostics {
  const triCount        = triangles.length / 9
  const fileSizeBytes   = STL_HEADER_BYTES + triCount * STL_BYTES_PER_TRI
  const estimatedMinutes = estimatePrintMinutes(triangles)
  return { triCount, fileSizeBytes, estimatedMinutes }
}

/** Human-readable file size: "610 KB", "1.24 MB", etc. */
export function formatFileSize(bytes: number): string {
  if (bytes < 1_024)             return `${bytes} B`
  if (bytes < 1_024 * 1_024)    return `${(bytes / 1_024).toFixed(1)} KB`
  return `${(bytes / (1_024 * 1_024)).toFixed(2)} MB`
}

/**
 * Human-readable rough print time.
 * E.g. "~45 min", "~1h 20m", "~3h"
 */
export function formatPrintTime(minutes: number): string {
  if (minutes < 60) return `~${minutes} min`
  const h = Math.floor(minutes / 60)
  const m = minutes % 60
  return m === 0 ? `~${h}h` : `~${h}h ${m}m`
}

/**
 * Human-readable triangle count: "24.8k", "132k", "450"
 */
export function formatTriCount(n: number): string {
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}k`
  return String(n)
}

// ── Internal helpers ──────────────────────────────────────────────────────────

function estimatePrintMinutes(triangles: Float32Array): number {
  if (triangles.length < 9) return 0

  // ── Bounding box ───────────────────────────────────────────────────────────
  let minX = Infinity,  maxX = -Infinity
  let minY = Infinity,  maxY = -Infinity
  let minZ = Infinity,  maxZ = -Infinity

  for (let i = 0; i < triangles.length; i += 3) {
    const x = triangles[i]!
    const y = triangles[i + 1]!
    const z = triangles[i + 2]!
    if (x < minX) minX = x; if (x > maxX) maxX = x
    if (y < minY) minY = y; if (y > maxY) maxY = y
    if (z < minZ) minZ = z; if (z > maxZ) maxZ = z
  }

  if (!isFinite(minX)) return 1

  const dx = maxX - minX  // mm
  const dy = maxY - minY  // mm
  const dz = maxZ - minZ  // mm

  const bboxVolumeMm3     = dx * dy * dz
  const estimatedSolidMm3 = bboxVolumeMm3 * FILL_FRACTION
  const hrs               = estimatedSolidMm3 / PRINT_RATE_MM3_PER_HR
  return Math.max(1, Math.round(hrs * 60))
}
