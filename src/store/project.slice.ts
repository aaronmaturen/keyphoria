// ─────────────────────────────────────────────────────────────────────────────
// Project slice — top-level project metadata & surface
// ─────────────────────────────────────────────────────────────────────────────

import type { StateCreator } from 'zustand'
import type { KeyboardSurface, Project } from '@/types'
import type { RootStore } from './root'

const DEFAULT_PROJECT: Project = {
  id: 'default',
  name: 'Untitled Keyboard',
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
  surface: {
    kind: 'sphere',
    radius: 120,
    arcSpan: Math.PI / 1.5,
  },
  modules: [
    {
      id: 'mx-1u',
      name: 'MX 1U',
      widthU: 1,
      heightU: 1,
      switchType: 'mx',
      params: { socketDepth: 4, rimHeight: 1.5 },
    },
  ],
  instances: [],
  exportSettings: {
    format: 'stl-binary',
    resolution: 'standard',
    includeSockets: true,
    includeClearance: false,
  },
}

export interface ProjectSlice {
  project: Project
  setSurface: (surface: KeyboardSurface) => void
  setProjectName: (name: string) => void
  resetProject: () => void
}

export const createProjectSlice: StateCreator<
  RootStore,
  [],
  [],
  ProjectSlice
> = (set) => ({
  project: DEFAULT_PROJECT,

  setSurface: (surface) =>
    set((state) => ({
      project: {
        ...state.project,
        surface,
        updatedAt: new Date().toISOString(),
      },
    })),

  setProjectName: (name) =>
    set((state) => ({
      project: {
        ...state.project,
        name,
        updatedAt: new Date().toISOString(),
      },
    })),

  resetProject: () =>
    set(() => ({
      project: {
        ...DEFAULT_PROJECT,
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
    })),
})
