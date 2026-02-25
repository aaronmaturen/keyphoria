// ─────────────────────────────────────────────────────────────────────────────
// geometry.worker.ts — off-main-thread SDF mesh generation
//
// Handles two request kinds:
//
//   'keyfield' (default)
//     Builds the full keyfield SDF scene from Project, runs marching cubes
//     at export resolution, returns Float32Array triangles zero-copy.
//
//   'case'
//     Builds a single case part ('top' or 'bottom') SDF, runs marching cubes
//     at case export resolution, returns Float32Array triangles zero-copy.
//
// Future: replace buildSdfScene + marchingCubes with a WASM call.
// ─────────────────────────────────────────────────────────────────────────────

import type { Project } from '@/types'
import { buildSdfScene, buildCasePart } from '@/core/sdf/scene'
import { marchingCubes, type McResolution } from '@/core/mesh'

// ── Message protocol ──────────────────────────────────────────────────────────

/** Keyfield mesh request */
export interface WorkerKeyfieldRequest {
  kind:        'keyfield'
  id:          string
  project:     Project
  /** Override resolution — defaults to exportResolution from the scene */
  resolution?: McResolution
}

/** Case mesh request — one watertight part per call */
export interface WorkerCaseRequest {
  kind:     'case'
  id:       string
  project:  Project
  /** Which part to generate */
  part:     'top' | 'bottom'
  /** Override resolution */
  resolution?: McResolution
}

export type WorkerRequest = WorkerKeyfieldRequest | WorkerCaseRequest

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
  const req = event.data

  try {
    let triangles: Float32Array

    if (req.kind === 'case') {
      // ── Case part ───────────────────────────────────────────────────────
      const scene = buildCasePart(req.project, req.part)
      if (!scene) {
        throw new Error(
          `Case generation not supported for surface kind "${req.project.surface.kind}". ` +
          'Only planar layouts are supported in Phase 5.',
        )
      }
      const res = req.resolution ?? scene.exportResolution
      triangles = marchingCubes(scene.sdf, scene.boundsMin, scene.boundsMax, res)

    } else {
      // ── Keyfield (default / 'keyfield') ──────────────────────────────────
      const scene = buildSdfScene(req.project)
      const res   = req.resolution ?? scene.exportResolution
      triangles   = marchingCubes(scene.sdf, scene.boundsMin, scene.boundsMax, res)
    }

    const response: WorkerResponseOk = { id: req.id, ok: true, triangles }
    self.postMessage(response, { transfer: [triangles.buffer] })

  } catch (err) {
    const error = err instanceof Error ? err.message : String(err)
    const response: WorkerResponseErr = { id: req.id, ok: false, error }
    self.postMessage(response)
  }
}
