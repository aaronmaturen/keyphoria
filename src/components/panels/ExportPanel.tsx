// ─────────────────────────────────────────────────────────────────────────────
// ExportPanel — right sidebar: export controls
// Delegates to the geometry engine + STL exporter; no math here.
// ─────────────────────────────────────────────────────────────────────────────

import { useState } from 'react'
import { useStore } from '@/store'
import { PlaceholderEngine } from '@/features/geometry'
import { exportSTL } from '@/features/export/stl'

const engine = new PlaceholderEngine()

type ExportState = 'idle' | 'generating' | 'done' | 'error'

export function ExportPanel() {
  const project = useStore((s) => s.project)
  const [state, setState] = useState<ExportState>('idle')
  const [errorMsg, setErrorMsg] = useState<string | null>(null)

  async function handleExport() {
    setState('generating')
    setErrorMsg(null)
    try {
      const triangles = await engine.generatePrintMesh(project)
      const safeName = project.name
        .toLowerCase()
        .replace(/\s+/g, '-')
        .replace(/[^a-z0-9-]/g, '')
      exportSTL(triangles, `${safeName}.stl`)
      setState('done')
      setTimeout(() => setState('idle'), 3000)
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err)
      setErrorMsg(msg)
      setState('error')
    }
  }

  const label: Record<ExportState, string> = {
    idle: 'Export STL',
    generating: 'Generating…',
    done: '✓ Downloaded',
    error: 'Export Failed',
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>

      {/* Header */}
      <div>
        <p className="panel-title" style={{ marginBottom: 0 }}>Export</p>
        <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginTop: '0.25rem' }}>
          Binary STL for 3D printing
        </p>
      </div>

      {/* Export settings summary */}
      <section>
        <p className="panel-title">Settings</p>
        <dl
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '0.25rem 0.5rem',
            fontSize: '0.8125rem',
          }}
        >
          <dt style={{ color: 'var(--color-text-muted)' }}>Format</dt>
          <dd style={{ margin: 0, fontWeight: 600 }}>Binary STL</dd>
          <dt style={{ color: 'var(--color-text-muted)' }}>Resolution</dt>
          <dd style={{ margin: 0, fontWeight: 600, textTransform: 'capitalize' }}>
            {project.exportSettings.resolution}
          </dd>
          <dt style={{ color: 'var(--color-text-muted)' }}>Sockets</dt>
          <dd style={{ margin: 0, fontWeight: 600 }}>
            {project.exportSettings.includeSockets ? 'Yes' : 'No'}
          </dd>
        </dl>
      </section>

      {/* Export button */}
      <button
        className="btn-primary"
        onClick={() => { void handleExport() }}
        disabled={state === 'generating'}
        style={{
          opacity: state === 'generating' ? 0.65 : 1,
          justifyContent: 'center',
        }}
      >
        {state === 'generating' && (
          <span
            style={{
              display: 'inline-block',
              width: '0.875rem',
              height: '0.875rem',
              border: '2px solid currentColor',
              borderTopColor: 'transparent',
              borderRadius: '50%',
              animation: 'spin 0.7s linear infinite',
            }}
          />
        )}
        {label[state]}
      </button>

      {/* Error message */}
      {state === 'error' && errorMsg && (
        <p
          style={{
            fontSize: '0.75rem',
            color: 'var(--color-gulf-orange-400)',
            margin: 0,
            wordBreak: 'break-word',
          }}
        >
          {errorMsg}
        </p>
      )}

      {/* Info */}
      <div
        style={{
          marginTop: 'auto',
          padding: '0.75rem',
          background: 'var(--color-surface-2)',
          border: '1px solid var(--color-border)',
          borderRadius: '6px',
          fontSize: '0.75rem',
          color: 'var(--color-text-muted)',
          lineHeight: 1.5,
        }}
      >
        <strong style={{ color: 'var(--color-text)' }}>Note:</strong>{' '}
        This is a placeholder geometry engine. The sphere shell is exported
        as a demo. Real SDF + marching cubes will be added in a future phase.
      </div>
    </div>
  )
}
