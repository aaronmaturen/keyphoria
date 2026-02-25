// ─────────────────────────────────────────────────────────────────────────────
// Project slice — top-level project metadata & surface
// ─────────────────────────────────────────────────────────────────────────────

import type { StateCreator } from 'zustand'
import type { KeyboardSurface, LayoutSettings, CaseSettings, ExportSettings, Project } from '@/types'
import type { RootStore } from './root'
import { generateDefaultLayout } from '@/features/geometry/defaultLayout'

export const DEFAULT_LAYOUT_SETTINGS: LayoutSettings = {
  rowStagger: 0,
  splitMode:  false,
  splitGap:   20,
  tentDeg:    0,
}

export const DEFAULT_CASE_SETTINGS: CaseSettings = {
  // wallThickness must be ≥ 2×pinRadius + 1 mm so corner bosses fit in wall material.
  // Default: 4 mm wall, 1.5 mm pin → 4 − 1.5 − 0.5 = 2.0 mm from inner cavity edge.
  wallThickness:           4.0,
  floorThickness:          2.0,
  shellHeight:             12.0,
  cornerRadius:            3.0,
  // Split at the plate bottom face (Y = −plateHy = −4 mm).
  // The shell rim is flush with the plate bottom; the plate rests on top of the shell.
  lidSeparationY:          -4,
  pinRadius:               1.5,
  pinHeight:               3.0,
  includeControllerCavity: false,
  cutouts:                 [],
  exportPart:              'both',
  showInViewport:          false,
}

const DEFAULT_SURFACE: KeyboardSurface = {
  kind:  'plane',
  width: 300,
  depth: 120,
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
    socketTolerance:  0.10,
    unifiedExport:    false,
  },
}

export interface ProjectSlice {
  project:               Project
  setSurface:            (surface: KeyboardSurface) => void
  setSurfaceWithLayout:  (surface: KeyboardSurface) => void
  setProjectName:        (name: string) => void
  setLayoutSettings:     (settings: Partial<LayoutSettings>) => void
  /** Apply a partial update to exportSettings. */
  setExportSettings:     (settings: Partial<ExportSettings>) => void
  /** Apply a partial update to caseSettings (creates it from defaults if absent). */
  setCaseSettings:       (settings: Partial<CaseSettings>) => void
  /** Remove caseSettings entirely, reverting to keyfield-only mode. */
  clearCaseSettings:     () => void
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

  setExportSettings: (settings) =>
    set((state) => ({
      project: {
        ...state.project,
        exportSettings: { ...state.project.exportSettings, ...settings },
        updatedAt: new Date().toISOString(),
      },
    })),

  setCaseSettings: (settings) =>
    set((state) => ({
      project: {
        ...state.project,
        caseSettings: {
          ...(state.project.caseSettings ?? DEFAULT_CASE_SETTINGS),
          ...settings,
        },
        updatedAt: new Date().toISOString(),
      },
    })),

  clearCaseSettings: () =>
    set((state) => ({
      project: {
        ...state.project,
        caseSettings: undefined,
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
