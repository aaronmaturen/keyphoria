// ─────────────────────────────────────────────────────────────────────────────
// SdfEngine — real geometry engine using SDF + marching cubes
//
// generatePreview      : synchronous, main thread, low resolution
// generatePrintMesh    : delegated to Worker, high resolution, non-blocking
// generateCasePreview  : synchronous, main thread, low-resolution case shells
// generateCaseMesh     : delegated to Worker, one watertight part at a time
//
// Resolution scaling:
//   The scene builder returns an adaptive `exportResolution` sized for 12
//   cells/socket at 'standard' quality.  'draft' and 'fine' scale that base
//   resolution by 0.60× and 1.50× respectively, still capped to avoid
//   exploding memory.  Resolution derivation runs on the main thread (just
//   closure construction — no MC sampling) and the scaled value is forwarded
//   to the worker as an explicit override.
// ─────────────────────────────────────────────────────────────────────────────

import * as THREE from 'three'
import type { Project } from '@/types'
import type { GeometryEngine } from './GeometryEngine'
import { buildSdfScene, buildCasePart } from '@/core/sdf/scene'
import { marchingCubes } from '@/core/mesh'
import type { McResolution } from '@/core/mesh'
import { WorkerClient } from '@/workers/WorkerClient'

let workerClient: WorkerClient | null = null
function getWorker(): WorkerClient {
  if (!workerClient) workerClient = new WorkerClient()
  return workerClient
}

// ── Resolution scaling ────────────────────────────────────────────────────────

const SCALE: Record<'draft' | 'standard' | 'fine', number> = {
  draft:    0.60,
  standard: 1.00,
  fine:     1.50,
}

const MAX_VOXELS: Record<'draft' | 'standard' | 'fine', number> = {
  draft:    192,
  standard: 320,
  fine:     512,
}

function scaleResolution(
  base: McResolution,
  setting: 'draft' | 'standard' | 'fine',
): McResolution {
  if (setting === 'standard') return base
  const s    = SCALE[setting]
  const maxN = MAX_VOXELS[setting]
  return {
    nx: Math.max(4, Math.min(Math.round(base.nx * s), maxN)),
    ny: Math.max(2, Math.min(Math.round(base.ny * s), maxN)),
    nz: Math.max(4, Math.min(Math.round(base.nz * s), maxN)),
  }
}

// ── Shared geometry builder ───────────────────────────────────────────────────

function buildGeometryFromTriangles(triangles: Float32Array): THREE.BufferGeometry {
  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.BufferAttribute(triangles, 3))
  geo.computeVertexNormals()
  return geo
}

export class SdfEngine implements GeometryEngine {
  // ── Keyfield preview ──────────────────────────────────────────────────────

  generatePreview(project: Project): THREE.BufferGeometry[] {
    const scene = buildSdfScene(project)

    const triangles = marchingCubes(
      scene.sdf,
      scene.boundsMin,
      scene.boundsMax,
      scene.previewResolution,
    )

    if (triangles.length === 0) return []
    return [buildGeometryFromTriangles(triangles)]
  }

  // ── Keyfield export ───────────────────────────────────────────────────────

  generatePrintMesh(project: Project): Promise<Float32Array> {
    // Build the scene on the main thread (closure construction only — < 1 ms)
    // to read the adaptive exportResolution, then scale it per the user setting.
    const scene = buildSdfScene(project)
    const res   = scaleResolution(
      scene.exportResolution,
      project.exportSettings.resolution,
    )
    return getWorker().requestMesh(project, res)
  }

  // ── Case preview (synchronous) ────────────────────────────────────────────

  generateCasePreview(
    project: Project,
    part:    'top' | 'bottom' | 'both',
  ): THREE.BufferGeometry[] {
    const scene = buildCasePart(project, part)
    if (!scene) return []

    const triangles = marchingCubes(
      scene.sdf,
      scene.boundsMin,
      scene.boundsMax,
      scene.previewResolution,
    )

    if (triangles.length === 0) return []
    return [buildGeometryFromTriangles(triangles)]
  }

  // ── Case mesh export (Worker-delegated) ───────────────────────────────────

  generateCaseMesh(
    project: Project,
    part:    'top' | 'bottom',
  ): Promise<Float32Array> {
    // Same main-thread bounds derivation pattern as generatePrintMesh
    const scene = buildCasePart(project, part)
    const res   = scene
      ? scaleResolution(scene.exportResolution, project.exportSettings.resolution)
      : undefined
    return getWorker().requestCaseMesh(project, part, res)
  }
}
