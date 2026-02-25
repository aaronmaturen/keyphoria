// ─────────────────────────────────────────────────────────────────────────────
// App — root component
// Composes the three-column AppShell with scene + panels.
// ─────────────────────────────────────────────────────────────────────────────

import { AppShell }       from '@/components/layout/AppShell'
import { KeyboardScene }  from '@/components/3d/KeyboardScene'
import { ProjectPanel }   from '@/components/panels/ProjectPanel'
import { ImportPanel }    from '@/components/panels/ImportPanel'
import { TransformPanel } from '@/components/panels/TransformPanel'
import { InstancePanel }  from '@/components/panels/InstancePanel'
import { ExportPanel }    from '@/components/panels/ExportPanel'

const DIVIDER = (
  <div style={{ borderTop: '1px solid var(--color-border)', margin: '1rem 0' }} />
)

export default function App() {
  return (
    <AppShell
      left={
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <ProjectPanel />
          {DIVIDER}
          <ImportPanel />
          {DIVIDER}
          <TransformPanel />
        </div>
      }
      viewport={<KeyboardScene />}
      right={
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <InstancePanel />
          {DIVIDER}
          <ExportPanel />
        </div>
      }
    />
  )
}
