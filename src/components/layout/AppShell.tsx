// ─────────────────────────────────────────────────────────────────────────────
// AppShell — top-level layout container
// Three columns: left panel | 3D viewport | right panel
// ─────────────────────────────────────────────────────────────────────────────

import type { ReactNode } from 'react'

interface AppShellProps {
  left:     ReactNode
  viewport: ReactNode
  right:    ReactNode
}

export function AppShell({ left, viewport, right }: AppShellProps) {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: '260px 1fr 260px',
        gridTemplateRows: '100vh',
        width: '100vw',
        height: '100vh',
        overflow: 'hidden',
        backgroundColor: 'var(--color-bg)',
      }}
    >
      {/* Left panel */}
      <aside
        style={{
          backgroundColor: 'var(--color-surface)',
          borderRight: '1px solid var(--color-border)',
          overflow: 'auto',
          padding: '1rem',
        }}
      >
        {left}
      </aside>

      {/* 3D viewport — fills remaining space */}
      <main style={{ position: 'relative', overflow: 'hidden' }}>
        {viewport}
      </main>

      {/* Right panel */}
      <aside
        style={{
          backgroundColor: 'var(--color-surface)',
          borderLeft: '1px solid var(--color-border)',
          overflow: 'auto',
          padding: '1rem',
        }}
      >
        {right}
      </aside>
    </div>
  )
}
