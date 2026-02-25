// ─────────────────────────────────────────────────────────────────────────────
// SdfEngine — real geometry engine using SDF + marching cubes
//
// generatePreview : synchronous, main thread, low resolution (~5–10ms)
//                   returns Three.js BufferGeometry from real marching cubes
// generatePrintMesh: delegated to Worker, high resolution, non-blocking
//
// This replaces PlaceholderEngine for all production rendering.
// ─────────────────────────────────────────────────────────────────────────────

import * as THREE from 'three'
import type { Project } from '@/types'
import type { GeometryEngine } from './GeometryEngine'
import { buildSdfScene } from '@/core/sdf/scene'
import { marchingCubes, RESOLUTION } from '@/core/mesh'
import { WorkerClient } from '@/workers/WorkerClient'

let workerClient: WorkerClient | null = null
function getWorker(): WorkerClient {
  if (!workerClient) workerClient = new WorkerClient()
  return workerClient
}

export class SdfEngine implements GeometryEngine {
  // ── Preview — synchronous marching cubes at low resolution ────────────────

  generatePreview(project: Project): THREE.BufferGeometry[] {
    const scene = buildSdfScene(project)

    const triangles = marchingCubes(
      scene.sdf,
      scene.boundsMin,
      scene.boundsMax,
      RESOLUTION.preview,
    )

    if (triangles.length === 0) return []

    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute(
      'position',
      new THREE.BufferAttribute(triangles, 3),
    )
    geometry.computeVertexNormals()

    return [geometry]
  }

  // ── Print mesh — high-resolution via Worker ───────────────────────────────

  generatePrintMesh(project: Project): Promise<Float32Array> {
    return getWorker().requestMesh(project)
  }
}
