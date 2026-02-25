// ─────────────────────────────────────────────────────────────────────────────
// Binary STL exporter
//
// STL Binary format:
//   80 bytes  — header (ASCII, unused)
//   4 bytes   — uint32 triangle count
//   per tri:
//     12 bytes — normal vector (3x float32)
//     12 bytes — vertex 0 (3x float32)
//     12 bytes — vertex 1 (3x float32)
//     12 bytes — vertex 2 (3x float32)
//      2 bytes — attribute byte count (always 0)
//   = 50 bytes per triangle
// ─────────────────────────────────────────────────────────────────────────────

const HEADER_SIZE = 80
const TRIANGLE_COUNT_SIZE = 4
const TRIANGLE_SIZE = 50  // 12 (normal) + 12+12+12 (verts) + 2 (attr)

/**
 * Compute face normal from three CCW vertices.
 * Returns [nx, ny, nz].
 */
function computeNormal(
  ax: number, ay: number, az: number,
  bx: number, by: number, bz: number,
  cx: number, cy: number, cz: number,
): [number, number, number] {
  const ux = bx - ax, uy = by - ay, uz = bz - az
  const vx = cx - ax, vy = cy - ay, vz = cz - az

  const nx = uy * vz - uz * vy
  const ny = uz * vx - ux * vz
  const nz = ux * vy - uy * vx

  const len = Math.sqrt(nx * nx + ny * ny + nz * nz)
  if (len === 0) return [0, 1, 0]  // degenerate triangle — use up vector

  return [nx / len, ny / len, nz / len]
}

/**
 * Convert a packed triangle Float32Array to a binary STL Blob.
 *
 * @param triangles  Flat array [x0,y0,z0, x1,y1,z1, x2,y2,z2, ...]
 *                   Length must be a multiple of 9.
 * @returns           Blob with MIME type model/stl
 */
export function trianglesToSTLBlob(triangles: Float32Array): Blob {
  if (triangles.length % 9 !== 0) {
    throw new Error(
      `Triangle buffer length must be a multiple of 9 (got ${triangles.length})`
    )
  }

  const triCount = triangles.length / 9
  const totalBytes = HEADER_SIZE + TRIANGLE_COUNT_SIZE + triCount * TRIANGLE_SIZE

  const buffer = new ArrayBuffer(totalBytes)
  const view = new DataView(buffer)

  // ── Header (80 bytes, ASCII) ───────────────────────────────────────────────
  const header = 'Keyphoria STL Export — https://keyphoria.io'
  for (let i = 0; i < Math.min(header.length, HEADER_SIZE); i++) {
    view.setUint8(i, header.charCodeAt(i))
  }

  // ── Triangle count ────────────────────────────────────────────────────────
  view.setUint32(HEADER_SIZE, triCount, true)

  // ── Triangles ─────────────────────────────────────────────────────────────
  let offset = HEADER_SIZE + TRIANGLE_COUNT_SIZE

  for (let t = 0; t < triCount; t++) {
    const base = t * 9

    const ax = triangles[base + 0]!
    const ay = triangles[base + 1]!
    const az = triangles[base + 2]!
    const bx = triangles[base + 3]!
    const by = triangles[base + 4]!
    const bz = triangles[base + 5]!
    const cx = triangles[base + 6]!
    const cy = triangles[base + 7]!
    const cz = triangles[base + 8]!

    const [nx, ny, nz] = computeNormal(ax, ay, az, bx, by, bz, cx, cy, cz)

    // Normal
    view.setFloat32(offset, nx, true); offset += 4
    view.setFloat32(offset, ny, true); offset += 4
    view.setFloat32(offset, nz, true); offset += 4

    // Vertex 0
    view.setFloat32(offset, ax, true); offset += 4
    view.setFloat32(offset, ay, true); offset += 4
    view.setFloat32(offset, az, true); offset += 4

    // Vertex 1
    view.setFloat32(offset, bx, true); offset += 4
    view.setFloat32(offset, by, true); offset += 4
    view.setFloat32(offset, bz, true); offset += 4

    // Vertex 2
    view.setFloat32(offset, cx, true); offset += 4
    view.setFloat32(offset, cy, true); offset += 4
    view.setFloat32(offset, cz, true); offset += 4

    // Attribute byte count (always 0)
    view.setUint16(offset, 0, true); offset += 2
  }

  return new Blob([buffer], { type: 'model/stl' })
}

/**
 * Trigger a browser download of the STL file.
 *
 * @param blob      STL Blob from trianglesToSTLBlob()
 * @param filename  Suggested filename (default: keyphoria-export.stl)
 */
export function downloadSTL(blob: Blob, filename = 'keyphoria-export.stl'): void {
  const url = URL.createObjectURL(blob)
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = filename
  anchor.click()
  // Clean up the object URL after a tick
  requestAnimationFrame(() => URL.revokeObjectURL(url))
}

/**
 * Convenience: generate + download in one call.
 */
export function exportSTL(triangles: Float32Array, filename?: string): void {
  const blob = trianglesToSTLBlob(triangles)
  downloadSTL(blob, filename)
}

/**
 * Concatenate two or more packed triangle buffers into a single flat
 * Float32Array suitable for a unified STL export.
 *
 * Each input must have length divisible by 9 (3 vertices × 3 floats).
 */
export function concatTriangles(...arrays: Float32Array[]): Float32Array {
  const total  = arrays.reduce((sum, a) => sum + a.length, 0)
  const result = new Float32Array(total)
  let offset   = 0
  for (const arr of arrays) {
    result.set(arr, offset)
    offset += arr.length
  }
  return result
}
