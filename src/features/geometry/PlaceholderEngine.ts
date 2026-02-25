// ─────────────────────────────────────────────────────────────────────────────
// PlaceholderEngine — demo geometry engine
//
// Demonstrates the architecture without real SDF / marching cubes.
// Generates:
//   - Sphere shell for the keyboard surface
//   - 6 key socket placeholders placed along an arc
//   - A triangle buffer for export demo
// ─────────────────────────────────────────────────────────────────────────────

import * as THREE from 'three'
import type { Project, SphereSurface } from '@/types'
import type { GeometryEngine } from './GeometryEngine'
import { WorkerClient } from '@/workers/WorkerClient'

// Lazy singleton — created once, reused across calls
let workerClient: WorkerClient | null = null

function getWorkerClient(): WorkerClient {
  if (!workerClient) {
    workerClient = new WorkerClient()
  }
  return workerClient
}

export class PlaceholderEngine implements GeometryEngine {
  // ── Preview ────────────────────────────────────────────────────────────────

  generatePreview(project: Project): THREE.BufferGeometry[] {
    const geometries: THREE.BufferGeometry[] = []

    geometries.push(this._buildSurface(project))
    geometries.push(...this._buildKeyPreviews(project))

    return geometries
  }

  private _buildSurface(project: Project): THREE.BufferGeometry {
    if (project.surface.kind === 'sphere') {
      const s = project.surface as SphereSurface
      // Wireframe shell — cheap preview only
      return new THREE.SphereGeometry(s.radius, 32, 24)
    }

    if (project.surface.kind === 'plane') {
      // Rotate to XZ plane (horizontal) so it reads as a tabletop surface
      const geo = new THREE.PlaneGeometry(280, 120, 10, 4)
      geo.rotateX(-Math.PI / 2)
      return geo
    }

    // Fallback for 'custom' — placeholder box
    return new THREE.BoxGeometry(200, 4, 200)
  }

  private _buildKeyPreviews(project: Project): THREE.BufferGeometry[] {
    if (project.surface.kind === 'sphere') {
      return this._buildSphereKeyPreviews(project.surface as SphereSurface)
    }
    if (project.surface.kind === 'plane') {
      return this._buildPlaneKeyPreviews()
    }
    return []
  }

  private _buildSphereKeyPreviews(s: SphereSurface): THREE.BufferGeometry[] {
    const COUNT = 6
    const arcSpan = s.arcSpan
    const r = s.radius
    const results: THREE.BufferGeometry[] = []

    for (let i = 0; i < COUNT; i++) {
      const t = i / (COUNT - 1)
      const theta = -arcSpan / 2 + t * arcSpan
      const phi = Math.PI / 2 // equator band

      const x = r * Math.sin(phi) * Math.cos(theta)
      const y = r * Math.cos(phi) + 20
      const z = r * Math.sin(phi) * Math.sin(theta)

      const keyGeo = new THREE.BoxGeometry(18, 4, 18)
      keyGeo.translate(x, y, z)

      // Orient to face outward from sphere center
      const normal = new THREE.Vector3(x, y, z).normalize()
      const up = new THREE.Vector3(0, 1, 0)
      const quaternion = new THREE.Quaternion().setFromUnitVectors(up, normal)
      keyGeo.applyQuaternion(quaternion)

      results.push(keyGeo)
    }

    return results
  }

  private _buildPlaneKeyPreviews(): THREE.BufferGeometry[] {
    const COUNT = 6
    const results: THREE.BufferGeometry[] = []
    const spacing = 21 // ~1u spacing (19.05mm + gap)
    const totalWidth = (COUNT - 1) * spacing
    const startX = -totalWidth / 2

    for (let i = 0; i < COUNT; i++) {
      const x = startX + i * spacing
      const keyGeo = new THREE.BoxGeometry(18, 4, 18)
      keyGeo.translate(x, 2, 0)  // sit on top of the plane
      results.push(keyGeo)
    }

    return results
  }

  // ── Print mesh ─────────────────────────────────────────────────────────────

  async generatePrintMesh(project: Project): Promise<Float32Array> {
    return getWorkerClient().requestMesh(project)
  }

  // ── Case — stubs (PlaceholderEngine does not generate case geometry) ───────

  generateCasePreview(_project: Project, _part: 'top' | 'bottom' | 'both'): THREE.BufferGeometry[] {
    return []
  }

  generateCaseMesh(_project: Project, _part: 'top' | 'bottom'): Promise<Float32Array> {
    return Promise.resolve(new Float32Array(0))
  }
}
