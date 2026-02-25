// ─────────────────────────────────────────────────────────────────────────────
// App — root component
// Composes the three-column AppShell with scene + panels.
// ─────────────────────────────────────────────────────────────────────────────

import { AppShell }      from '@/components/layout/AppShell'
import { KeyboardScene } from '@/components/3d/KeyboardScene'
import { ProjectPanel }  from '@/components/panels/ProjectPanel'
import { InstancePanel } from '@/components/panels/InstancePanel'
import { ExportPanel }   from '@/components/panels/ExportPanel'

export default function App() {
  return (
    <AppShell
      left={<ProjectPanel />}
      viewport={<KeyboardScene />}
      right={
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
          <InstancePanel />
          <div
            style={{
              borderTop: '1px solid var(--color-border)',
              marginTop: '1.5rem',
              paddingTop: '1.5rem',
            }}
          >
            <ExportPanel />
          </div>
        </div>
      }
    />
  )
}
