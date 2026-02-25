// ─────────────────────────────────────────────────────────────────────────────
// SdfEngine — real geometry engine using SDF + marching cubes
//
// generatePreview      : synchronous, main thread, low resolution
// generatePrintMesh    : delegated to Worker, high resolution, non-blocking
// generateCasePreview  : synchronous, main thread, low-resolution case shells
// generateCaseMesh     : delegated to Worker, one watertight part at a time
// ─────────────────────────────────────────────────────────────────────────────

import * as THREE from 'three'
import type { Project } from '@/types'
import type { GeometryEngine } from './GeometryEngine'
import { buildSdfScene, buildCasePart } from '@/core/sdf/scene'
import { marchingCubes } from '@/core/mesh'
import { WorkerClient } from '@/workers/WorkerClient'

let workerClient: WorkerClient | null = null
function getWorker(): WorkerClient {
  if (!workerClient) workerClient = new WorkerClient()
  return workerClient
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
    return getWorker().requestMesh(project)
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
    return getWorker().requestCaseMesh(project, part)
  }
}
