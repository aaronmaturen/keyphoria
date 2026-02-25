// ─────────────────────────────────────────────────────────────────────────────
// Root store type — the combined shape of all slices.
// Import this in slice files to avoid circular-reference issues.
// ─────────────────────────────────────────────────────────────────────────────

import type { ProjectSlice } from './project.slice'
import type { LayoutSlice } from './layout.slice'

export type RootStore = ProjectSlice & LayoutSlice
