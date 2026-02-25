// ─────────────────────────────────────────────────────────────────────────────
// App — root component
// Composes the three-column AppShell with scene + panels.
// ─────────────────────────────────────────────────────────────────────────────

import { AppShell }    from '@/components/layout/AppShell'
import { KeyboardScene } from '@/components/3d/KeyboardScene'
import { ProjectPanel }  from '@/components/panels/ProjectPanel'
import { ExportPanel }   from '@/components/panels/ExportPanel'

export default function App() {
  return (
    <AppShell
      left={<ProjectPanel />}
      viewport={<KeyboardScene />}
      right={<ExportPanel />}
    />
  )
}
