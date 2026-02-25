// ─────────────────────────────────────────────────────────────────────────────
// Project slice — top-level project metadata & surface
// ─────────────────────────────────────────────────────────────────────────────

import type { StateCreator } from 'zustand'
import type { KeyboardSurface, LayoutSettings, Project } from '@/types'
import type { RootStore } from './root'
import { generateDefaultLayout } from '@/features/geometry/defaultLayout'

export const DEFAULT_LAYOUT_SETTINGS: LayoutSettings = {
  rowStagger: 0,
  splitMode:  false,
  splitGap:   20,
  tentDeg:    0,
}

const DEFAULT_SURFACE: KeyboardSurface = {
  kind:    'sphere',
  radius:  120,
  arcSpan: Math.PI / 1.5,
}

const DEFAULT_PROJECT: Project = {
  id:        'default',
  name:      'Untitled Keyboard',
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
  surface:   DEFAULT_SURFACE,
  modules: [
    {
      id:         'mx-1u',
      name:       'MX 1U',
      widthU:     1,
      heightU:    1,
      switchType: 'mx',
      params:     { socketDepth: 4, rimHeight: 1.5 },
    },
  ],
  // Pre-populate with the default layout so the scene is non-empty on load
  instances:      generateDefaultLayout(DEFAULT_SURFACE),
  layoutSettings: DEFAULT_LAYOUT_SETTINGS,
  exportSettings: {
    format:           'stl-binary',
    resolution:       'standard',
    includeSockets:   true,
    includeClearance: false,
  },
}

export interface ProjectSlice {
  project:               Project
  setSurface:            (surface: KeyboardSurface) => void
  setSurfaceWithLayout:  (surface: KeyboardSurface) => void
  setProjectName:        (name: string) => void
  setLayoutSettings:     (settings: Partial<LayoutSettings>) => void
  resetProject:          () => void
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

  /**
   * Switch surface AND regenerate a sensible default key layout atomically.
   * Also clears any active selection.
   */
  setSurfaceWithLayout: (surface) =>
    set((state) => ({
      project: {
        ...DEFAULT_PROJECT,
        id:             crypto.randomUUID(),
        surface,
        instances:      generateDefaultLayout(surface),
        layoutSettings: state.project.layoutSettings,  // preserve current settings
        updatedAt:      new Date().toISOString(),
      },
      selectedInstanceId: null,
    })),

  setProjectName: (name) =>
    set((state) => ({
      project: {
        ...state.project,
        name,
        updatedAt: new Date().toISOString(),
      },
    })),

  setLayoutSettings: (settings) =>
    set((state) => ({
      project: {
        ...state.project,
        layoutSettings: { ...state.project.layoutSettings, ...settings },
        updatedAt: new Date().toISOString(),
      },
    })),

  resetProject: () =>
    set(() => ({
      project: {
        ...DEFAULT_PROJECT,
        id:        crypto.randomUUID(),
        instances: generateDefaultLayout(DEFAULT_SURFACE),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      selectedInstanceId: null,
    })),
})
