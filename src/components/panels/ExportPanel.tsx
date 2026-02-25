// ─────────────────────────────────────────────────────────────────────────────
// ExportPanel — export controls for keyfield and case geometry
//
// Sections:
//   • Case settings (enable/configure wall thickness, shell height, cutouts …)
//   • Export controls — keyfield STL or case STL (top / bottom / both)
//
// No geometry math lives here.  All computation is delegated to SdfEngine.
// ─────────────────────────────────────────────────────────────────────────────

import { useState } from 'react'
import { useStore } from '@/store'
import { SdfEngine } from '@/features/geometry'
import { exportSTL } from '@/features/export/stl'
import type { CaseCutoutSpec, WallSide, CaseCutoutKind } from '@/types'

const engine = new SdfEngine()

type ExportState = 'idle' | 'generating' | 'done' | 'error'

// ─────────────────────────────────────────────────────────────────────────────
// Helper: labelled numeric input
// ─────────────────────────────────────────────────────────────────────────────

function NumField({
  label, value, min, max, step = 0.5, onChange,
}: {
  label:    string
  value:    number
  min?:     number
  max?:     number
  step?:    number
  onChange: (v: number) => void
}) {
  return (
    <label style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem', fontSize: '0.8rem' }}>
      <span style={{ color: 'var(--color-text-muted)' }}>{label}</span>
      <input
        type="number"
        value={value}
        min={min}
        max={max}
        step={step}
        onChange={(e) => onChange(parseFloat(e.target.value) || 0)}
        style={{
          background:  'var(--color-surface-2)',
          border:      '1px solid var(--color-border)',
          borderRadius: '4px',
          color:       'var(--color-text)',
          padding:     '0.25rem 0.4rem',
          width:       '100%',
        }}
      />
    </label>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// Cutout list editor
// ─────────────────────────────────────────────────────────────────────────────

const CUTOUT_DEFAULTS: Record<CaseCutoutKind, Pick<CaseCutoutSpec, 'offsetMm' | 'riseFromFloorMm'>> = {
  'usb-c': { offsetMm: 0, riseFromFloorMm: 5 },
  'trrs':  { offsetMm: 0, riseFromFloorMm: 5 },
}

function CutoutEditor({
  cutouts,
  onChange,
}: {
  cutouts:  ReadonlyArray<CaseCutoutSpec>
  onChange: (cutouts: CaseCutoutSpec[]) => void
}) {
  function addCutout() {
    const spec: CaseCutoutSpec = {
      kind:             'usb-c',
      side:             'front',
      offsetMm:         0,
      riseFromFloorMm:  5,
    }
    onChange([...cutouts, spec])
  }

  function removeCutout(i: number) {
    onChange(cutouts.filter((_, idx) => idx !== i))
  }

  function updateCutout(i: number, patch: Partial<CaseCutoutSpec>) {
    const next = cutouts.map((c, idx) => {
      if (idx !== i) return c
      const merged = { ...c, ...patch }
      // Reset offsets when kind changes
      if (patch.kind && patch.kind !== c.kind) {
        return { ...merged, ...CUTOUT_DEFAULTS[patch.kind] }
      }
      return merged
    })
    onChange(next)
  }

  const selectStyle = {
    background:   'var(--color-surface-2)',
    border:       '1px solid var(--color-border)',
    borderRadius: '4px',
    color:        'var(--color-text)',
    padding:      '0.2rem 0.3rem',
    fontSize:     '0.8rem',
  } as const

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
      {cutouts.map((c, i) => (
        <div
          key={i}
          style={{
            display:      'grid',
            gridTemplateColumns: '1fr 1fr',
            gap:          '0.35rem',
            padding:      '0.5rem',
            background:   'var(--color-surface-2)',
            border:       '1px solid var(--color-border)',
            borderRadius: '4px',
            position:     'relative',
          }}
        >
          {/* Remove button */}
          <button
            onClick={() => removeCutout(i)}
            style={{
              position:     'absolute',
              top:          '0.25rem',
              right:        '0.25rem',
              background:   'transparent',
              border:       'none',
              color:        'var(--color-text-muted)',
              cursor:       'pointer',
              fontSize:     '0.9rem',
              lineHeight:   1,
            }}
            title="Remove cutout"
          >×</button>

          <label style={{ fontSize: '0.78rem', display: 'flex', flexDirection: 'column', gap: '0.15rem' }}>
            <span style={{ color: 'var(--color-text-muted)' }}>Port</span>
            <select value={c.kind} onChange={(e) => updateCutout(i, { kind: e.target.value as CaseCutoutKind })} style={selectStyle}>
              <option value="usb-c">USB-C</option>
              <option value="trrs">TRRS</option>
            </select>
          </label>

          <label style={{ fontSize: '0.78rem', display: 'flex', flexDirection: 'column', gap: '0.15rem' }}>
            <span style={{ color: 'var(--color-text-muted)' }}>Wall</span>
            <select value={c.side} onChange={(e) => updateCutout(i, { side: e.target.value as WallSide })} style={selectStyle}>
              <option value="front">Front</option>
              <option value="back">Back</option>
              <option value="left">Left</option>
              <option value="right">Right</option>
            </select>
          </label>

          <NumField
            label="Lateral offset (mm)"
            value={c.offsetMm}
            min={-80} max={80} step={1}
            onChange={(v) => updateCutout(i, { offsetMm: v })}
          />
          <NumField
            label="Rise from floor (mm)"
            value={c.riseFromFloorMm}
            min={1} max={50} step={0.5}
            onChange={(v) => updateCutout(i, { riseFromFloorMm: v })}
          />
        </div>
      ))}
      <button
        onClick={addCutout}
        style={{
          background:   'transparent',
          border:       '1px dashed var(--color-border)',
          borderRadius: '4px',
          color:        'var(--color-text-muted)',
          padding:      '0.35rem',
          cursor:       'pointer',
          fontSize:     '0.78rem',
        }}
      >
        + Add cutout
      </button>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// Main panel
// ─────────────────────────────────────────────────────────────────────────────

export function ExportPanel() {
  const project          = useStore((s) => s.project)
  const setCaseSettings  = useStore((s) => s.setCaseSettings)
  const clearCaseSettings= useStore((s) => s.clearCaseSettings)

  const [keyfieldState, setKeyfieldState] = useState<ExportState>('idle')
  const [caseTopState,  setCaseTopState]  = useState<ExportState>('idle')
  const [caseBotState,  setCaseBotState]  = useState<ExportState>('idle')
  const [errorMsg, setErrorMsg] = useState<string | null>(null)

  const cs = project.caseSettings

  // ── Helpers ───────────────────────────────────────────────────────────────

  const safeName = project.name
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^a-z0-9-]/g, '')

  async function handleKeyfieldExport() {
    setKeyfieldState('generating')
    setErrorMsg(null)
    try {
      const triangles = await engine.generatePrintMesh(project)
      exportSTL(triangles, `${safeName}-keyfield.stl`)
      setKeyfieldState('done')
      setTimeout(() => setKeyfieldState('idle'), 3000)
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : String(err))
      setKeyfieldState('error')
    }
  }

  async function handleCaseExport(part: 'top' | 'bottom') {
    const setState = part === 'top' ? setCaseTopState : setCaseBotState
    setState('generating')
    setErrorMsg(null)
    try {
      const triangles = await engine.generateCaseMesh(project, part)
      if (triangles.length === 0) throw new Error('No geometry generated — check case settings.')
      exportSTL(triangles, `${safeName}-case-${part}.stl`)
      setState('done')
      setTimeout(() => setState('idle'), 3000)
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : String(err))
      setState('error')
    }
  }

  const btnLabel = (s: ExportState, idle: string) =>
    ({ idle, generating: 'Generating…', done: '✓ Downloaded', error: 'Failed' })[s] ?? idle

  // ── Render ────────────────────────────────────────────────────────────────

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>

      {/* ── Header ── */}
      <div>
        <p className="panel-title" style={{ marginBottom: 0 }}>Export</p>
        <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginTop: '0.25rem' }}>
          STL files for 3D printing
        </p>
      </div>

      {/* ── Keyfield section ── */}
      <section>
        <p className="panel-title" style={{ marginBottom: '0.5rem' }}>Keyfield plate</p>
        <button
          className="btn-primary"
          onClick={() => { void handleKeyfieldExport() }}
          disabled={keyfieldState === 'generating'}
          style={{ opacity: keyfieldState === 'generating' ? 0.65 : 1, justifyContent: 'center', width: '100%' }}
        >
          {keyfieldState === 'generating' && <Spinner />}
          {btnLabel(keyfieldState, 'Export Keyfield STL')}
        </button>
      </section>

      {/* ── Case toggle ── */}
      <section>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
          <p className="panel-title" style={{ margin: 0 }}>Case shell</p>
          <label style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.8rem', cursor: 'pointer' }}>
            <input
              type="checkbox"
              checked={!!cs}
              onChange={(e) => {
                if (e.target.checked) setCaseSettings({})
                else clearCaseSettings()
              }}
            />
            Enable
          </label>
        </div>

        {cs && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>

            {/* Show in viewport */}
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.8rem', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={cs.showInViewport}
                onChange={(e) => setCaseSettings({ showInViewport: e.target.checked })}
              />
              <span>Show case in viewport</span>
            </label>

            {/* Dimensions */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
              <NumField
                label="Wall thickness (mm)"
                value={cs.wallThickness}
                min={1} max={10}
                onChange={(v) => setCaseSettings({ wallThickness: v })}
              />
              <NumField
                label="Floor thickness (mm)"
                value={cs.floorThickness}
                min={1} max={8}
                onChange={(v) => setCaseSettings({ floorThickness: v })}
              />
              <NumField
                label="Shell height (mm)"
                value={cs.shellHeight}
                min={5} max={40}
                onChange={(v) => setCaseSettings({ shellHeight: v })}
              />
              <NumField
                label="Corner radius (mm)"
                value={cs.cornerRadius}
                min={0} max={10}
                onChange={(v) => setCaseSettings({ cornerRadius: v })}
              />
              <NumField
                label="Lid split Y (mm)"
                value={cs.lidSeparationY}
                min={-10} max={10} step={0.5}
                onChange={(v) => setCaseSettings({ lidSeparationY: v })}
              />
            </div>

            {/* Alignment pins */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
              <NumField
                label="Pin radius (mm)"
                value={cs.pinRadius}
                min={0.8} max={4} step={0.1}
                onChange={(v) => setCaseSettings({ pinRadius: v })}
              />
              <NumField
                label="Pin height (mm)"
                value={cs.pinHeight}
                min={1} max={10} step={0.5}
                onChange={(v) => setCaseSettings({ pinHeight: v })}
              />
            </div>

            {/* Controller cavity toggle */}
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.8rem', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={cs.includeControllerCavity}
                onChange={(e) => setCaseSettings({ includeControllerCavity: e.target.checked })}
              />
              <span>Controller cavity + M2 standoffs</span>
            </label>

            {/* Cutouts */}
            <div>
              <p style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-text)', marginBottom: '0.35rem' }}>
                Port cutouts
              </p>
              <CutoutEditor
                cutouts={cs.cutouts}
                onChange={(cutouts) => setCaseSettings({ cutouts })}
              />
            </div>

            {/* Export part selector */}
            <div>
              <p style={{ fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.35rem' }}>Export part</p>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                {(['top', 'bottom', 'both'] as const).map((p) => (
                  <label key={p} style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.8rem', cursor: 'pointer' }}>
                    <input
                      type="radio"
                      name="exportPart"
                      value={p}
                      checked={cs.exportPart === p}
                      onChange={() => setCaseSettings({ exportPart: p })}
                    />
                    {p.charAt(0).toUpperCase() + p.slice(1)}
                  </label>
                ))}
              </div>
            </div>

            {/* Export buttons */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {(cs.exportPart === 'top' || cs.exportPart === 'both') && (
                <button
                  className="btn-primary"
                  onClick={() => { void handleCaseExport('top') }}
                  disabled={caseTopState === 'generating'}
                  style={{ opacity: caseTopState === 'generating' ? 0.65 : 1, justifyContent: 'center' }}
                >
                  {caseTopState === 'generating' && <Spinner />}
                  {btnLabel(caseTopState, 'Export Top Shell STL')}
                </button>
              )}
              {(cs.exportPart === 'bottom' || cs.exportPart === 'both') && (
                <button
                  className="btn-primary"
                  onClick={() => { void handleCaseExport('bottom') }}
                  disabled={caseBotState === 'generating'}
                  style={{ opacity: caseBotState === 'generating' ? 0.65 : 1, justifyContent: 'center' }}
                >
                  {caseBotState === 'generating' && <Spinner />}
                  {btnLabel(caseBotState, 'Export Bottom Shell STL')}
                </button>
              )}
            </div>
          </div>
        )}
      </section>

      {/* Error message */}
      {errorMsg && (
        <p style={{ fontSize: '0.75rem', color: 'var(--color-gulf-orange-400)', margin: 0, wordBreak: 'break-word' }}>
          {errorMsg}
        </p>
      )}

      {/* Settings summary */}
      <section style={{ marginTop: 'auto' }}>
        <p className="panel-title" style={{ marginBottom: '0.35rem' }}>Keyfield settings</p>
        <dl style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.25rem 0.5rem', fontSize: '0.8125rem' }}>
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
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// Micro-component: spinner
// ─────────────────────────────────────────────────────────────────────────────

function Spinner() {
  return (
    <span
      style={{
        display:       'inline-block',
        width:         '0.875rem',
        height:        '0.875rem',
        border:        '2px solid currentColor',
        borderTopColor:'transparent',
        borderRadius:  '50%',
        animation:     'spin 0.7s linear infinite',
      }}
    />
  )
}
