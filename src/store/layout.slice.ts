// ─────────────────────────────────────────────────────────────────────────────
// Layout slice — KeyInstance CRUD and selection
// ─────────────────────────────────────────────────────────────────────────────

import type { StateCreator } from 'zustand'
import type { KeyInstance } from '@/types'
import type { RootStore } from './root'

export interface LayoutSlice {
  selectedInstanceId: string | null
  selectInstance:     (id: string | null) => void
  addInstance:        (instance: KeyInstance) => void
  removeInstance:     (id: string) => void
  updateInstance:     (id: string, patch: Partial<Omit<KeyInstance, 'id'>>) => void
  clearInstances:     () => void
  /** Replace all instances atomically — used by KLE importer */
  importKleLayout:    (instances: ReadonlyArray<KeyInstance>) => void
}

export const createLayoutSlice: StateCreator<
  RootStore,
  [],
  [],
  LayoutSlice
> = (set) => ({
  selectedInstanceId: null,

  selectInstance: (id) => set(() => ({ selectedInstanceId: id })),

  addInstance: (instance) =>
    set((state) => ({
      project: {
        ...state.project,
        instances: [...state.project.instances, instance],
        updatedAt: new Date().toISOString(),
      },
    })),

  removeInstance: (id) =>
    set((state) => ({
      project: {
        ...state.project,
        instances: state.project.instances.filter((inst) => inst.id !== id),
        updatedAt: new Date().toISOString(),
      },
      selectedInstanceId:
        state.selectedInstanceId === id ? null : state.selectedInstanceId,
    })),

  updateInstance: (id, patch) =>
    set((state) => ({
      project: {
        ...state.project,
        instances: state.project.instances.map((inst) =>
          inst.id === id ? { ...inst, ...patch } : inst
        ),
        updatedAt: new Date().toISOString(),
      },
    })),

  clearInstances: () =>
    set((state) => ({
      project: {
        ...state.project,
        instances: [],
        updatedAt: new Date().toISOString(),
      },
    })),

  importKleLayout: (instances) =>
    set((state) => ({
      project: {
        ...state.project,
        instances,
        updatedAt: new Date().toISOString(),
      },
      selectedInstanceId: null,
    })),
})
