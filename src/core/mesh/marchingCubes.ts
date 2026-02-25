// ─────────────────────────────────────────────────────────────────────────────
// Marching Cubes — Lorensen & Cline isosurface extraction
//
// Samples an SdfFn over an axis-aligned grid and extracts the isosurface
// at value 0 (the SDF zero crossing = the surface).
//
// Returns a flat Float32Array:
//   [x0,y0,z0, x1,y1,z1, x2,y2,z2,  ← triangle 0
//    x3,y3,z3, ...                    ← triangle 1, …]
//
// No Three.js. No UI. Pure computation — safe to run in a Worker.
// ─────────────────────────────────────────────────────────────────────────────

import type { Vec3 } from '@/types'
import type { SdfFn } from '@/core/sdf/types'
import { edgeTable, triTable } from './tables'

// ── Resolution presets ────────────────────────────────────────────────────────

export const RESOLUTION = {
  /**
   * Synchronous main-thread placeholder — shown for ~300ms while the worker
   * computes the real mesh. Intentionally low; don't judge geometry quality here.
   * At sphere R=120: cell ≈ 9.6mm, socket spans ~1.5 cells.
   */
  preview:  28,
  /**
   * Fast worker pass — good enough to judge key layout and spacing.
   * Cell ≈ 5.6mm, socket spans ~2.6 cells.
   */
  standard: 48,
  /**
   * Worker export pass — consistent socket shapes, printable quality.
   * Cell ≈ 2.8mm, socket spans ~5.2 cells.
   */
  fine:     96,
  /**
   * High-fidelity export — very consistent, slow (~1–2s in worker).
   * Cell ≈ 2.1mm, socket spans ~6.9 cells.
   * NOTE: even at this resolution, rotated sockets will be ~0.5mm rounder
   * than axis-aligned ones. Exact socket geometry requires post-MC CSG.
   */
  ultra:    128,
} as const

// ── Main function ─────────────────────────────────────────────────────────────

/**
 * Run marching cubes over the given SDF within boundsMin..boundsMax.
 *
 * @param sdf        The signed distance function to polygonise
 * @param boundsMin  Grid minimum corner
 * @param boundsMax  Grid maximum corner
 * @param resolution Number of grid cells per axis (resolution³ total cells)
 * @returns          Flat Float32Array of triangle vertices [x,y,z, …]
 */
export function marchingCubes(
  sdf: SdfFn,
  boundsMin: Vec3,
  boundsMax: Vec3,
  resolution: number,
): Float32Array {
  const nx = resolution
  const ny = resolution
  const nz = resolution

  const dx = (boundsMax.x - boundsMin.x) / nx
  const dy = (boundsMax.y - boundsMin.y) / ny
  const dz = (boundsMax.z - boundsMin.z) / nz

  // Pre-allocate a generously-sized output buffer.
  // Typical triangle count ≈ resolution² × 2; we'll slice at the end.
  const maxTriangles = resolution * resolution * resolution * 6
  const out = new Float32Array(maxTriangles * 9)  // 9 floats per triangle
  let outIdx = 0

  // Edge vertex cache — computed lazily for each cube, reused within cube
  const edgeVerts = new Array<Vec3 | null>(12)

  for (let iz = 0; iz < nz; iz++) {
    for (let iy = 0; iy < ny; iy++) {
      for (let ix = 0; ix < nx; ix++) {
        const x0 = boundsMin.x + ix * dx
        const y0 = boundsMin.y + iy * dy
        const z0 = boundsMin.z + iz * dz
        const x1 = x0 + dx
        const y1 = y0 + dy
        const z1 = z0 + dz

        // ── 8 corner positions ──────────────────────────────────────────────
        const px0 = x0, px1 = x1
        const py0 = y0, py1 = y1
        const pz0 = z0, pz1 = z1

        // ── Sample SDF at all 8 corners ─────────────────────────────────────
        const d0 = sdf({ x: px0, y: py0, z: pz0 })  // v0
        const d1 = sdf({ x: px1, y: py0, z: pz0 })  // v1
        const d2 = sdf({ x: px1, y: py1, z: pz0 })  // v2
        const d3 = sdf({ x: px0, y: py1, z: pz0 })  // v3
        const d4 = sdf({ x: px0, y: py0, z: pz1 })  // v4
        const d5 = sdf({ x: px1, y: py0, z: pz1 })  // v5
        const d6 = sdf({ x: px1, y: py1, z: pz1 })  // v6
        const d7 = sdf({ x: px0, y: py1, z: pz1 })  // v7

        // ── Build cube index ─────────────────────────────────────────────────
        let cubeIndex = 0
        if (d0 < 0) cubeIndex |= 1
        if (d1 < 0) cubeIndex |= 2
        if (d2 < 0) cubeIndex |= 4
        if (d3 < 0) cubeIndex |= 8
        if (d4 < 0) cubeIndex |= 16
        if (d5 < 0) cubeIndex |= 32
        if (d6 < 0) cubeIndex |= 64
        if (d7 < 0) cubeIndex |= 128

        const edges = edgeTable[cubeIndex]!
        if (edges === 0) continue   // entirely inside or outside — no surface

        // ── Compute edge intersection vertices (only where needed) ──────────
        edgeVerts[0]  = edges & 0x001 ? interp(px0,py0,pz0, px1,py0,pz0, d0,d1) : null
        edgeVerts[1]  = edges & 0x002 ? interp(px1,py0,pz0, px1,py1,pz0, d1,d2) : null
        edgeVerts[2]  = edges & 0x004 ? interp(px1,py1,pz0, px0,py1,pz0, d2,d3) : null
        edgeVerts[3]  = edges & 0x008 ? interp(px0,py1,pz0, px0,py0,pz0, d3,d0) : null
        edgeVerts[4]  = edges & 0x010 ? interp(px0,py0,pz1, px1,py0,pz1, d4,d5) : null
        edgeVerts[5]  = edges & 0x020 ? interp(px1,py0,pz1, px1,py1,pz1, d5,d6) : null
        edgeVerts[6]  = edges & 0x040 ? interp(px1,py1,pz1, px0,py1,pz1, d6,d7) : null
        edgeVerts[7]  = edges & 0x080 ? interp(px0,py1,pz1, px0,py0,pz1, d7,d4) : null
        edgeVerts[8]  = edges & 0x100 ? interp(px0,py0,pz0, px0,py0,pz1, d0,d4) : null
        edgeVerts[9]  = edges & 0x200 ? interp(px1,py0,pz0, px1,py0,pz1, d1,d5) : null
        edgeVerts[10] = edges & 0x400 ? interp(px1,py1,pz0, px1,py1,pz1, d2,d6) : null
        edgeVerts[11] = edges & 0x800 ? interp(px0,py1,pz0, px0,py1,pz1, d3,d7) : null

        // ── Emit triangles ───────────────────────────────────────────────────
        const tris = triTable[cubeIndex]!
        for (let ti = 0; ti < tris.length; ti += 3) {
          const va = edgeVerts[tris[ti]!]!
          const vb = edgeVerts[tris[ti + 1]!]!
          const vc = edgeVerts[tris[ti + 2]!]!

          out[outIdx++] = va.x; out[outIdx++] = va.y; out[outIdx++] = va.z
          out[outIdx++] = vb.x; out[outIdx++] = vb.y; out[outIdx++] = vb.z
          out[outIdx++] = vc.x; out[outIdx++] = vc.y; out[outIdx++] = vc.z
        }
      }
    }
  }

  // Return only the filled portion
  return out.slice(0, outIdx)
}

// ── Helpers ───────────────────────────────────────────────────────────────────

/**
 * Linearly interpolate the isosurface crossing point on an edge.
 * Returns the point where the SDF crosses 0 between (ax,ay,az) and (bx,by,bz).
 */
function interp(
  ax: number, ay: number, az: number,
  bx: number, by: number, bz: number,
  da: number, db: number,
): Vec3 {
  const eps = 1e-9
  if (Math.abs(da) < eps) return { x: ax, y: ay, z: az }
  if (Math.abs(db) < eps) return { x: bx, y: by, z: bz }
  if (Math.abs(da - db) < eps) return { x: ax, y: ay, z: az }
  const t = da / (da - db)
  return {
    x: ax + t * (bx - ax),
    y: ay + t * (by - ay),
    z: az + t * (bz - az),
  }
}

// ── Convenience: build BufferGeometry-compatible position attribute ────────────

/**
 * Convert a flat triangle buffer into a {position, count} descriptor
 * ready for THREE.BufferAttribute.
 */
export function trianglesToPositionBuffer(triangles: Float32Array): {
  positions: Float32Array
  count: number
} {
  return { positions: triangles, count: triangles.length / 3 }
}
