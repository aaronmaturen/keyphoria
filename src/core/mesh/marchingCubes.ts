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

// ── Resolution types ──────────────────────────────────────────────────────────

/**
 * Per-axis voxel resolution for marching cubes.
 *
 * Using separate nx/ny/nz lets us match cell size to the actual geometry
 * extents on each axis rather than over-sampling short axes (e.g. a 4mm
 * slab needs ~8 Y-cells, not 96).
 *
 * Rule of thumb for socket quality (14.5mm MX hole):
 *   ≥ 4 cells → visible holes (no hexagons)
 *   ≥ 6 cells → recognisable squares
 *   ≥ 8 cells → clean squares with minimal rounding
 *   ≥12 cells → print-quality squares
 */
export interface McResolution {
  nx: number
  ny: number
  nz: number
}

/** Build a uniform cubic resolution (convenience helper). */
export function uniformRes(n: number): McResolution {
  return { nx: n, ny: n, nz: n }
}

/**
 * Compute per-axis resolution so every axis gets `cellsPerSocket` cells
 * across the 14.5mm MX socket, capped at `maxN` per axis.
 */
export function adaptiveRes(
  boundsMin: { x: number; y: number; z: number },
  boundsMax: { x: number; y: number; z: number },
  cellsPerSocket: number,
  maxN = 256,
): McResolution {
  const SOCKET_MM = 14.5
  const cellMm    = SOCKET_MM / cellsPerSocket
  return {
    nx: Math.min(Math.ceil((boundsMax.x - boundsMin.x) / cellMm), maxN),
    ny: Math.min(Math.ceil((boundsMax.y - boundsMin.y) / cellMm), maxN),
    nz: Math.min(Math.ceil((boundsMax.z - boundsMin.z) / cellMm), maxN),
  }
}

// Legacy scalar presets — kept for sphere scenes where a uniform grid is fine.
export const RESOLUTION = {
  preview:  28,
  standard: 48,
  fine:     96,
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
  resolution: McResolution,
): Float32Array {
  const { nx, ny, nz } = resolution

  const dx = (boundsMax.x - boundsMin.x) / nx
  const dy = (boundsMax.y - boundsMin.y) / ny
  const dz = (boundsMax.z - boundsMin.z) / nz

  // Pre-allocate output buffer.
  // Worst case: 5 triangles per voxel (Marching Cubes upper bound).
  // In practice ≪ 1 triangle/voxel for typical keyboard geometry.
  const maxTriangles = nx * ny * nz * 5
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
