// ─────────────────────────────────────────────────────────────────────────────
// geometry.worker.ts — off-main-thread mesh generation
//
// Receives: WorkerRequest (serialised Project)
// Returns:  WorkerResponse (Float32Array triangle buffer)
//
// The main thread never blocks — all heavy computation lives here.
// Future: replace meshgen with WASM module call.
// ─────────────────────────────────────────────────────────────────────────────

import type { Project, SphereSurface } from '@/types'

// ── Message protocol ──────────────────────────────────────────────────────────

export interface WorkerRequest {
  id: string
  project: Project
}

export interface WorkerResponseOk {
  id: string
  ok: true
  triangles: Float32Array
}

export interface WorkerResponseErr {
  id: string
  ok: false
  error: string
}

export type WorkerResponse = WorkerResponseOk | WorkerResponseErr

// ── Mesh generation ───────────────────────────────────────────────────────────

/**
 * Generate a sphere shell triangle buffer.
 *
 * Returns a flat Float32Array:
 *   [x0,y0,z0, x1,y1,z1, x2,y2,z2,  ← triangle 0
 *    x3,y3,z3, x4,y4,z4, x5,y5,z5,  ← triangle 1
 *    …]
 *
 * Each group of 9 floats is one triangle (3 vertices × 3 components).
 */
function generateSphereMesh(radius: number, segments: number): Float32Array {
  const triangles: number[] = []

  for (let lat = 0; lat < segments; lat++) {
    for (let lon = 0; lon < segments * 2; lon++) {
      const theta0 = (lat / segments) * Math.PI
      const theta1 = ((lat + 1) / segments) * Math.PI
      const phi0 = (lon / (segments * 2)) * Math.PI * 2
      const phi1 = ((lon + 1) / (segments * 2)) * Math.PI * 2

      // 4 corners of the quad
      const p00 = spherePoint(radius, theta0, phi0)
      const p01 = spherePoint(radius, theta0, phi1)
      const p10 = spherePoint(radius, theta1, phi0)
      const p11 = spherePoint(radius, theta1, phi1)

      // Tri 1: p00, p10, p11
      pushVec(triangles, p00)
      pushVec(triangles, p10)
      pushVec(triangles, p11)

      // Tri 2: p00, p11, p01
      pushVec(triangles, p00)
      pushVec(triangles, p11)
      pushVec(triangles, p01)
    }
  }

  return new Float32Array(triangles)
}

function spherePoint(
  r: number,
  theta: number,
  phi: number
): [number, number, number] {
  return [
    r * Math.sin(theta) * Math.cos(phi),
    r * Math.cos(theta),
    r * Math.sin(theta) * Math.sin(phi),
  ]
}

function pushVec(arr: number[], v: [number, number, number]): void {
  arr.push(v[0], v[1], v[2])
}

function generateMeshForProject(project: Project): Float32Array {
  const { surface } = project

  if (surface.kind === 'sphere') {
    const s = surface as SphereSurface
    // Resolution scales with surface area — capped for placeholder
    const segments = 24
    return generateSphereMesh(s.radius, segments)
  }

  // Fallback: small triangle for unsupported surface types
  return new Float32Array([
    0, 0, 0,
    100, 0, 0,
    50, 0, 100,
  ])
}

// ── Worker message handler ────────────────────────────────────────────────────

self.onmessage = (event: MessageEvent<WorkerRequest>) => {
  const { id, project } = event.data

  try {
    const triangles = generateMeshForProject(project)
    const response: WorkerResponseOk = { id, ok: true, triangles }
    // Transfer the buffer for zero-copy transfer
    self.postMessage(response, { transfer: [triangles.buffer] })
  } catch (err) {
    const error = err instanceof Error ? err.message : String(err)
    const response: WorkerResponseErr = { id, ok: false, error }
    self.postMessage(response)
  }
}
