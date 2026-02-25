// ─────────────────────────────────────────────────────────────────────────────
// InstancePanel — right sidebar: selected key editor + add/remove actions
//
// No geometry math in here. All position calculations (theta↔position, etc.)
// are delegated to helpers in @/features/geometry.
// Only reads/dispatches to store.
// ─────────────────────────────────────────────────────────────────────────────

import { useStore } from '@/store'
import type { KeyboardSurface, KeyInstance } from '@/types'
import { IDENTITY_TRANSFORM } from '@/types'
import {
  thetaFromPosition,
  positionFromTheta,
} from '@/features/geometry/defaultLayout'

// ── Style tokens ──────────────────────────────────────────────────────────────

const labelStyle: React.CSSProperties = {
  color:      'var(--color-text-muted)',
  fontSize:   '0.75rem',
  fontWeight: 500,
  marginBottom: '0.2rem',
  display: 'block',
}

const valueStyle: React.CSSProperties = {
  color:      'var(--color-text)',
  fontSize:   '0.875rem',
  fontWeight: 600,
}

const rowStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: '0.2rem',
}

const dividerStyle: React.CSSProperties = {
  borderBottom: '1px solid var(--color-border)',
  margin: '0.75rem 0',
}

// ── Switch type options ───────────────────────────────────────────────────────

const SWITCH_OPTIONS = [
  { value: 'mx',   label: 'Cherry MX' },
  { value: 'choc', label: 'Kailh Choc' },
  { value: 'alps', label: 'Alps/Matias' },
]

// ─────────────────────────────────────────────────────────────────────────────

export function InstancePanel() {
  const project            = useStore((s) => s.project)
  const selectedId         = useStore((s) => s.selectedInstanceId)
  const selectInstance     = useStore((s) => s.selectInstance)
  const addInstance        = useStore((s) => s.addInstance)
  const updateInstance     = useStore((s) => s.updateInstance)
  const removeInstance     = useStore((s) => s.removeInstance)

  const { surface, instances, modules } = project

  const selected = selectedId
    ? instances.find((i) => i.id === selectedId) ?? null
    : null

  const selectedModule = selected
    ? modules.find((m) => m.id === selected.moduleId)
    : null

  // ── Add a key at the next sensible position ──────────────────────────────
  function handleAddKey() {
    const newInstance = buildNextInstance(surface, instances)
    addInstance(newInstance)
    selectInstance(newInstance.id)
  }

  // ── Delete selected key ───────────────────────────────────────────────────
  function handleDelete() {
    if (selected) removeInstance(selected.id)
  }

  // ── Position editing ─────────────────────────────────────────────────────
  function handleThetaChange(deg: number) {
    if (!selected || surface.kind !== 'sphere') return
    const rad = deg * (Math.PI / 180)
    const newPos = positionFromTheta(rad, surface.radius, selected.transform.position.y)
    updateInstance(selected.id, {
      transform: { ...selected.transform, position: newPos },
    })
  }

  function handlePlaneXChange(x: number) {
    if (!selected || surface.kind !== 'plane') return
    updateInstance(selected.id, {
      transform: {
        ...selected.transform,
        position: { ...selected.transform.position, x },
      },
    })
  }

  function handlePlaneZChange(z: number) {
    if (!selected || surface.kind !== 'plane') return
    updateInstance(selected.id, {
      transform: {
        ...selected.transform,
        position: { ...selected.transform.position, z },
      },
    })
  }

  // ─────────────────────────────────────────────────────────────────────────

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>

      {/* Header */}
      <div>
        <p
          style={{
            fontFamily:    'var(--font-heading)',
            fontSize:      '0.6875rem',
            fontWeight:    700,
            letterSpacing: '0.12em',
            color:         'var(--color-text-muted)',
            textTransform: 'uppercase',
            margin:        0,
          }}
        >
          Key Inspector
        </p>
      </div>

      {/* Add key + count */}
      <section>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
          <span style={{ ...valueStyle, fontSize: '0.8125rem' }}>
            {instances.length} {instances.length === 1 ? 'key' : 'keys'}
          </span>
          <button
            onClick={handleAddKey}
            style={{
              padding:      '0.3rem 0.75rem',
              background:   'var(--color-accent)',
              border:       'none',
              borderRadius: '4px',
              color:        '#000',
              fontFamily:   'var(--font-body)',
              fontSize:     '0.8125rem',
              fontWeight:   700,
              cursor:       'pointer',
            }}
          >
            + Add Key
          </button>
        </div>
      </section>

      <div style={dividerStyle} />

      {/* No selection state */}
      {!selected && (
        <div
          style={{
            color:      'var(--color-text-muted)',
            fontSize:   '0.8125rem',
            lineHeight: 1.5,
            padding:    '0.5rem 0',
          }}
        >
          Click a key in the viewport to select and edit it.
        </div>
      )}

      {/* Selected key editor */}
      {selected && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>

          {/* Key ID */}
          <div style={rowStyle}>
            <span style={labelStyle}>Key ID</span>
            <span
              style={{
                ...valueStyle,
                fontSize:   '0.6875rem',
                fontFamily: 'monospace',
                color:      'var(--color-text-muted)',
              }}
            >
              {selected.id.slice(0, 8)}…
            </span>
          </div>

          {/* Row / Col */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
            <div style={rowStyle}>
              <span style={labelStyle}>Row</span>
              <span style={valueStyle}>{selected.row}</span>
            </div>
            <div style={rowStyle}>
              <span style={labelStyle}>Col</span>
              <span style={valueStyle}>{selected.col}</span>
            </div>
          </div>

          {/* Key unit size */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
            <div style={rowStyle}>
              <span style={labelStyle}>Width</span>
              <span style={valueStyle}>{selected.uWidth}u</span>
            </div>
            <div style={rowStyle}>
              <span style={labelStyle}>Height</span>
              <span style={valueStyle}>{selected.uHeight}u</span>
            </div>
          </div>

          <div style={dividerStyle} />

          {/* Position — sphere */}
          {surface.kind === 'sphere' && (() => {
            const theta    = thetaFromPosition(selected.transform.position.x, selected.transform.position.z)
            const thetaDeg = +(theta * (180 / Math.PI)).toFixed(1)
            const halfSpan = +(surface.arcSpan / 2 * (180 / Math.PI)).toFixed(1)
            return (
              <div style={rowStyle}>
                <span style={labelStyle}>Arc angle</span>
                <input
                  type="range"
                  min={-halfSpan}
                  max={halfSpan}
                  step={0.5}
                  value={thetaDeg}
                  onChange={(e) => handleThetaChange(+e.target.value)}
                  style={{ width: '100%', accentColor: 'var(--color-accent)' }}
                />
                <span style={{ ...valueStyle, fontSize: '0.8125rem' }}>
                  {thetaDeg > 0 ? '+' : ''}{thetaDeg}°
                </span>
              </div>
            )
          })()}

          {/* Position — plane */}
          {surface.kind === 'plane' && (
            <>
              <div style={rowStyle}>
                <span style={labelStyle}>X position (mm)</span>
                <input
                  type="range"
                  min={-(surface.width / 2 - 10)}
                  max={(surface.width / 2 - 10)}
                  step={1}
                  value={+selected.transform.position.x.toFixed(1)}
                  onChange={(e) => handlePlaneXChange(+e.target.value)}
                  style={{ width: '100%', accentColor: 'var(--color-accent)' }}
                />
                <span style={{ ...valueStyle, fontSize: '0.8125rem' }}>
                  {selected.transform.position.x.toFixed(1)} mm
                </span>
              </div>
              <div style={rowStyle}>
                <span style={labelStyle}>Z position (mm)</span>
                <input
                  type="range"
                  min={-(surface.depth / 2 - 10)}
                  max={(surface.depth / 2 - 10)}
                  step={1}
                  value={+selected.transform.position.z.toFixed(1)}
                  onChange={(e) => handlePlaneZChange(+e.target.value)}
                  style={{ width: '100%', accentColor: 'var(--color-accent)' }}
                />
                <span style={{ ...valueStyle, fontSize: '0.8125rem' }}>
                  {selected.transform.position.z.toFixed(1)} mm
                </span>
              </div>
            </>
          )}

          <div style={dividerStyle} />

          {/* Switch type */}
          <div style={rowStyle}>
            <span style={labelStyle}>Switch Type</span>
            <div style={{ display: 'flex', gap: '0.375rem', flexWrap: 'wrap' }}>
              {SWITCH_OPTIONS.map((opt) => {
                const isActive = (selectedModule?.switchType ?? 'mx') === opt.value
                return (
                  <span
                    key={opt.value}
                    style={{
                      padding:      '0.2rem 0.5rem',
                      borderRadius: '3px',
                      fontSize:     '0.75rem',
                      fontWeight:   isActive ? 700 : 400,
                      background:   isActive ? 'var(--color-gulf-900)' : 'var(--color-surface-2)',
                      border:       `1px solid ${isActive ? 'var(--color-accent)' : 'var(--color-border)'}`,
                      color:        isActive ? 'var(--color-accent)' : 'var(--color-text-muted)',
                    }}
                  >
                    {opt.label}
                  </span>
                )
              })}
            </div>
            <span
              style={{
                fontSize:  '0.7rem',
                color:     'var(--color-text-muted)',
                marginTop: '0.25rem',
              }}
            >
              Switch type editing coming in Phase 4
            </span>
          </div>

          <div style={dividerStyle} />

          {/* Raw position readout */}
          <div style={rowStyle}>
            <span style={labelStyle}>World position</span>
            <span style={{ ...valueStyle, fontSize: '0.75rem', fontFamily: 'monospace' }}>
              ({selected.transform.position.x.toFixed(1)},&nbsp;
               {selected.transform.position.y.toFixed(1)},&nbsp;
               {selected.transform.position.z.toFixed(1)})
            </span>
          </div>

          <div style={dividerStyle} />

          {/* Delete */}
          <button
            onClick={handleDelete}
            style={{
              padding:      '0.45rem 0.75rem',
              background:   'transparent',
              border:       '1px solid oklch(0.55 0.18 20)',
              borderRadius: '4px',
              color:        'oklch(0.7 0.15 20)',
              fontFamily:   'var(--font-body)',
              fontSize:     '0.875rem',
              cursor:       'pointer',
              textAlign:    'left',
            }}
          >
            Delete key
          </button>
        </div>
      )}
    </div>
  )
}

// ── Helper: compute a sensible position for the next new key ───────────────────

function buildNextInstance(
  surface: KeyboardSurface,
  existing: ReadonlyArray<KeyInstance>,
): KeyInstance {
  const DEFAULT_MODULE_ID = 'mx-1u'

  if (surface.kind === 'sphere') {
    const R = surface.radius
    const thetas = existing.map((i) =>
      thetaFromPosition(i.transform.position.x, i.transform.position.z)
    )
    // Place after the current maximum theta, one key-unit (~21mm) along the arc
    const maxTheta = thetas.length > 0 ? Math.max(...thetas) : -surface.arcSpan / 2
    const nextTheta = maxTheta + (21 / R)
    // Clamp within the arc span
    const clampedTheta = Math.min(nextTheta, surface.arcSpan / 2)

    return {
      id:       crypto.randomUUID(),
      moduleId: DEFAULT_MODULE_ID,
      transform: {
        position: positionFromTheta(clampedTheta, R, 0),
        rotation: IDENTITY_TRANSFORM.rotation,
        scale:    IDENTITY_TRANSFORM.scale,
      },
      row: 0, col: existing.length, uWidth: 1, uHeight: 1,
    }
  }

  if (surface.kind === 'plane') {
    const xs     = existing.map((i) => i.transform.position.x)
    const maxX   = xs.length > 0 ? Math.max(...xs) : -(surface.width / 4)
    const nextX  = Math.min(maxX + 21, surface.width / 2 - 10)
    return {
      id:       crypto.randomUUID(),
      moduleId: DEFAULT_MODULE_ID,
      transform: {
        position: { x: nextX, y: 0, z: 0 },
        rotation: IDENTITY_TRANSFORM.rotation,
        scale:    IDENTITY_TRANSFORM.scale,
      },
      row: 0, col: existing.length, uWidth: 1, uHeight: 1,
    }
  }

  // Custom / fallback
  return {
    id:       crypto.randomUUID(),
    moduleId: DEFAULT_MODULE_ID,
    transform: IDENTITY_TRANSFORM,
    row: 0, col: existing.length, uWidth: 1, uHeight: 1,
  }
}
