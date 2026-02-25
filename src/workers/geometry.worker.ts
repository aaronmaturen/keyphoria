// ─────────────────────────────────────────────────────────────────────────────
// geometry.worker.ts — off-main-thread SDF mesh generation
//
// Receives: WorkerRequest  { id, project, resolution? }
// Returns:  WorkerResponse { id, ok, triangles | error }
//
// The worker builds the SDF scene from the serialised Project, then runs
// marching cubes at the requested resolution. The resulting Float32Array is
// transferred zero-copy back to the main thread.
//
// Future: replace buildSdfScene + marchingCubes with a WASM call.
// ─────────────────────────────────────────────────────────────────────────────

import type { Project } from '@/types'
import { buildSdfScene } from '@/core/sdf/scene'
import { marchingCubes, type McResolution } from '@/core/mesh'

// ── Message protocol ──────────────────────────────────────────────────────────

export interface WorkerRequest {
  id:          string
  project:     Project
  /** Override resolution — defaults to exportResolution from the scene */
  resolution?: McResolution
}

export interface WorkerResponseOk {
  id:        string
  ok:        true
  triangles: Float32Array
}

export interface WorkerResponseErr {
  id:    string
  ok:    false
  error: string
}

export type WorkerResponse = WorkerResponseOk | WorkerResponseErr

// ── Message handler ───────────────────────────────────────────────────────────

self.onmessage = (event: MessageEvent<WorkerRequest>) => {
  const { id, project, resolution } = event.data

  try {
    const scene = buildSdfScene(project)

    const res = resolution ?? scene.exportResolution

    const triangles = marchingCubes(
      scene.sdf,
      scene.boundsMin,
      scene.boundsMax,
      res,
    )

    const response: WorkerResponseOk = { id, ok: true, triangles }
    self.postMessage(response, { transfer: [triangles.buffer] })

  } catch (err) {
    const error = err instanceof Error ? err.message : String(err)
    const response: WorkerResponseErr = { id, ok: false, error }
    self.postMessage(response)
  }
}
