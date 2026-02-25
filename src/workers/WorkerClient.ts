// ─────────────────────────────────────────────────────────────────────────────
// WorkerClient — main-thread wrapper for geometry.worker.ts
//
// Provides a clean Promise-based API so callers never see raw postMessage.
// Tracks in-flight requests by UUID for concurrent support.
//
// requestMesh      — keyfield mesh at export resolution
// requestCaseMesh  — single case part (top | bottom) at case export resolution
// ─────────────────────────────────────────────────────────────────────────────

import type { Project } from '@/types'
import type { WorkerRequest, WorkerResponse } from './geometry.worker'
import type { McResolution } from '@/core/mesh'

type Resolve = (value: Float32Array) => void
type Reject  = (reason: Error) => void

export class WorkerClient {
  private readonly worker:  Worker
  private readonly pending = new Map<string, { resolve: Resolve; reject: Reject }>()

  constructor() {
    // Vite handles the ?worker suffix for module workers
    this.worker = new Worker(
      new URL('./geometry.worker.ts', import.meta.url),
      { type: 'module' },
    )

    this.worker.onmessage = (event: MessageEvent<WorkerResponse>) => {
      const msg      = event.data
      const handlers = this.pending.get(msg.id)
      if (!handlers) return

      this.pending.delete(msg.id)

      if (msg.ok) {
        handlers.resolve(msg.triangles)
      } else {
        handlers.reject(new Error(msg.error))
      }
    }

    this.worker.onerror = (event) => {
      const message = event.message ?? 'Worker error'
      for (const [, handlers] of this.pending) {
        handlers.reject(new Error(message))
      }
      this.pending.clear()
    }
  }

  // ── Keyfield mesh ─────────────────────────────────────────────────────────

  requestMesh(project: Project, resolution?: McResolution): Promise<Float32Array> {
    return new Promise<Float32Array>((resolve, reject) => {
      const id = crypto.randomUUID()
      this.pending.set(id, { resolve, reject })

      const request: WorkerRequest = { kind: 'keyfield', id, project, resolution }
      this.worker.postMessage(request)
    })
  }

  // ── Case part mesh ────────────────────────────────────────────────────────

  requestCaseMesh(
    project:     Project,
    part:        'top' | 'bottom',
    resolution?: McResolution,
  ): Promise<Float32Array> {
    return new Promise<Float32Array>((resolve, reject) => {
      const id = crypto.randomUUID()
      this.pending.set(id, { resolve, reject })

      const request: WorkerRequest = { kind: 'case', id, project, part, resolution }
      this.worker.postMessage(request)
    })
  }

  // ── Lifecycle ─────────────────────────────────────────────────────────────

  terminate(): void {
    this.worker.terminate()
    this.pending.clear()
  }
}
