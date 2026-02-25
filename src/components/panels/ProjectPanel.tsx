// ─────────────────────────────────────────────────────────────────────────────
// ProjectPanel — left sidebar: project info + surface selector
// No geometry math here — only reads/dispatches to store.
// ─────────────────────────────────────────────────────────────────────────────

import { useStore } from '@/store'
import type { KeyboardSurface } from '@/types'

const SURFACE_OPTIONS: { label: string; value: KeyboardSurface }[] = [
  // {
  //   label: 'Sphere (r=120mm)',
  //   value: { kind: 'sphere', radius: 120, arcSpan: Math.PI / 1.5 },
  // },
  // {
  //   label: 'Sphere (r=80mm)',
  //   value: { kind: 'sphere', radius: 80, arcSpan: Math.PI / 1.4 },
  // },
  {
    label: 'Plane',
    value: { kind: 'plane', width: 300, depth: 120 },
  },
]

export function ProjectPanel() {
  const project               = useStore((s) => s.project)
  const setSurfaceWithLayout  = useStore((s) => s.setSurfaceWithLayout)
  const setName               = useStore((s) => s.setProjectName)
  const instances   = project.instances

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>

      {/* Header */}
      <div>
        <h1
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '1.5rem',
            fontWeight: 700,
            letterSpacing: '0.04em',
            color: 'var(--color-accent)',
            margin: 0,
          }}
        >
          KEYPHORIA
        </h1>
        <p
          style={{
            fontSize: '0.75rem',
            color: 'var(--color-text-muted)',
            marginTop: '0.125rem',
          }}
        >
          3D Keyboard Sculpting Engine
        </p>
      </div>

      {/* Project name */}
      <section>
        <p className="panel-title">Project</p>
        <input
          type="text"
          value={project.name}
          onChange={(e) => setName(e.target.value)}
          style={{
            width: '100%',
            padding: '0.4rem 0.6rem',
            background: 'var(--color-surface-2)',
            border: '1px solid var(--color-border)',
            borderRadius: '4px',
            color: 'var(--color-text)',
            fontFamily: 'var(--font-body)',
            fontSize: '0.875rem',
          }}
        />
      </section>

      {/* Surface selector */}
      <section>
        <p className="panel-title">Surface</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.375rem' }}>
          {SURFACE_OPTIONS.map((opt) => {
            const isActive =
              project.surface.kind === opt.value.kind &&
              (opt.value.kind !== 'sphere' ||
                (project.surface.kind === 'sphere' &&
                  project.surface.radius === opt.value.radius))
            return (
              <button
                key={opt.label}
                onClick={() => setSurfaceWithLayout(opt.value)}
                style={{
                  textAlign: 'left',
                  padding: '0.45rem 0.75rem',
                  background: isActive
                    ? 'var(--color-gulf-900)'
                    : 'var(--color-surface-2)',
                  border: `1px solid ${isActive ? 'var(--color-accent)' : 'var(--color-border)'}`,
                  borderRadius: '4px',
                  color: isActive
                    ? 'var(--color-accent)'
                    : 'var(--color-text)',
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.875rem',
                  cursor: 'pointer',
                  transition: 'border-color 0.15s, color 0.15s',
                }}
              >
                {opt.label}
              </button>
            )
          })}
        </div>
      </section>

      {/* Stats */}
      <section>
        <p className="panel-title">Layout</p>
        <dl
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '0.25rem 0.5rem',
            fontSize: '0.8125rem',
          }}
        >
          <dt style={{ color: 'var(--color-text-muted)' }}>Keys</dt>
          <dd style={{ margin: 0, fontWeight: 600 }}>{instances.length}</dd>
          <dt style={{ color: 'var(--color-text-muted)' }}>Surface</dt>
          <dd style={{ margin: 0, fontWeight: 600, textTransform: 'capitalize' }}>
            {project.surface.kind}
          </dd>
        </dl>
      </section>
    </div>
  )
}
