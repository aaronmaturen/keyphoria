// ─────────────────────────────────────────────────────────────────────────────
// App — root component
//
// Layout: three-column AppShell (left panel | viewport | right panel)
//         + two independent modals rendered as body portals.
//
//   LayoutModal    → Import KLE
//   TransformModal → row stagger, split mode, tenting
// ─────────────────────────────────────────────────────────────────────────────

import { useState } from 'react'
import { AppShell }        from '@/components/layout/AppShell'
import { KeyboardScene }   from '@/components/3d/KeyboardScene'
import { ProjectPanel }    from '@/components/panels/ProjectPanel'
import { InstancePanel }   from '@/components/panels/InstancePanel'
import { ExportPanel }     from '@/components/panels/ExportPanel'
import { LayoutModal }     from '@/components/modals/LayoutModal'
import { TransformModal }  from '@/components/modals/TransformModal'

const DIVIDER = (
  <div style={{ borderTop: '1px solid var(--color-border)', margin: '1rem 0' }} />
)

export default function App() {
  const [layoutOpen,    setLayoutOpen]    = useState(false)
  const [transformOpen, setTransformOpen] = useState(false)

  return (
    <>
      <AppShell
        left={
          <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
            <ProjectPanel />
            {DIVIDER}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <SidebarButton
                icon={<ImportIcon />}
                label="Import Layout"
                onClick={() => setLayoutOpen(true)}
              />
              <SidebarButton
                icon={<TransformIcon />}
                label="Transforms"
                onClick={() => setTransformOpen(true)}
              />
            </div>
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

      <LayoutModal
        isOpen={layoutOpen}
        onClose={() => setLayoutOpen(false)}
      />
      <TransformModal
        isOpen={transformOpen}
        onClose={() => setTransformOpen(false)}
      />
    </>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// SidebarButton — a full-width button that opens a modal
// ─────────────────────────────────────────────────────────────────────────────

function SidebarButton({
  icon, label, onClick,
}: {
  icon:    React.ReactNode
  label:   string
  onClick: () => void
}) {
  return (
    <button
      onClick={onClick}
      style={{
        display:        'flex',
        alignItems:     'center',
        gap:            '0.5rem',
        width:          '100%',
        padding:        '0.55rem 0.75rem',
        background:     'var(--color-surface-2)',
        border:         '1px solid var(--color-border)',
        borderRadius:   '6px',
        color:          'var(--color-text-muted)',
        fontFamily:     'var(--font-body)',
        fontSize:       '0.875rem',
        cursor:         'pointer',
        transition:     'color 0.12s, border-color 0.12s, background 0.12s',
        textAlign:      'left',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.color       = 'var(--color-text)'
        e.currentTarget.style.borderColor = 'var(--color-accent)'
        e.currentTarget.style.background  = 'var(--color-gulf-800)'
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.color       = 'var(--color-text-muted)'
        e.currentTarget.style.borderColor = 'var(--color-border)'
        e.currentTarget.style.background  = 'var(--color-surface-2)'
      }}
    >
      <span style={{ opacity: 0.6, display: 'flex', flexShrink: 0 }}>{icon}</span>
      {label}
    </button>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// Icons
// ─────────────────────────────────────────────────────────────────────────────

function ImportIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <rect x="1" y="1" width="5" height="5" rx="1" fill="currentColor" />
      <rect x="8" y="1" width="5" height="5" rx="1" fill="currentColor" />
      <rect x="1" y="8" width="5" height="5" rx="1" fill="currentColor" />
      <rect x="8" y="8" width="5" height="5" rx="1" fill="currentColor" />
    </svg>
  )
}

function TransformIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path d="M2 4h10M2 7h7M2 10h4" stroke="currentColor" strokeWidth="1.5"
            strokeLinecap="round" />
    </svg>
  )
}
