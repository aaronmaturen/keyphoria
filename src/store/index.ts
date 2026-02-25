// ─────────────────────────────────────────────────────────────────────────────
// Keyphoria global store
//
// Usage:
//   const project = useStore((s) => s.project)
//   const setSurface = useStore((s) => s.setSurface)
// ─────────────────────────────────────────────────────────────────────────────

import { create } from 'zustand'
import type { RootStore } from './root'
import { createProjectSlice } from './project.slice'
import { createLayoutSlice } from './layout.slice'

export const useStore = create<RootStore>()((...a) => ({
  ...createProjectSlice(...a),
  ...createLayoutSlice(...a),
}))

// Convenience typed selectors
export type { RootStore }
