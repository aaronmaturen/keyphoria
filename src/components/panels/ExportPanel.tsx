// ─────────────────────────────────────────────────────────────────────────────
// ExportPanel
//
// Three sections:
//   1. Export Settings  — resolution, socket tolerance, unified mode
//   2. Keyfield plate   — export button + post-export diagnostics
//   3. Case shell       — enable toggle, geometry settings, export buttons
//
// All geometry computation is delegated to SdfEngine (→ worker).
// This component owns only UI state and download orchestration.
// ─────────────────────────────────────────────────────────────────────────────

import { useState } from 'react'
import { useStore } from '@/store'
import { SdfEngine } from '@/features/geometry'
import { exportSTL, concatTriangles } from '@/features/export/stl'
import {
  computeDiagnostics,
  formatFileSize,
  formatPrintTime,
  formatTriCount,
  type ExportDiagnostics,
} from '@/features/export/diagnostics'
import type { CaseCutoutSpec, WallSide, CaseCutoutKind } from '@/types'

const engine = new SdfEngine()

// ── Types ─────────────────────────────────────────────────────────────────────

type ExportState = 'idle' | 'running' | 'done' | 'error'

// ── Shared design tokens (inline — avoids Tailwind class coupling) ────────────

const SURFACE_2 = 'var(--color-surface-2)'
const BORDER    = 'var(--color-border)'
const TEXT      = 'var(--color-text)'
const MUTED     = 'var(--color-text-muted)'
const ACCENT    = 'var(--color-accent)'

const fieldStyle: React.CSSProperties = {
  background:   SURFACE_2,
  border:       `1px solid ${BORDER}`,
  borderRadius: '4px',
  color:        TEXT,
  padding:      '0.25rem 0.4rem',
  width:        '100%',
  fontSize:     '0.8rem',
}

// ── Sub-components ────────────────────────────────────────────────────────────

function Spinner() {
  return (
    <span
      style={{
        display:        'inline-block',
        width:          '0.875rem',
        height:         '0.875rem',
        border:         '2px solid currentColor',
        borderTopColor: 'transparent',
        borderRadius:   '50%',
        animation:      'spin 0.7s linear infinite',
        flexShrink:     0,
      }}
    />
  )
}

function DiagnosticsRow({ diag }: { diag: ExportDiagnostics }) {
  return (
    <p
      style={{
        display:    'flex',
        flexWrap:   'wrap',
        gap:        '0.15rem 0.4rem',
        margin:     0,
        fontSize:   '0.73rem',
        color:      MUTED,
        fontVariantNumeric: 'tabular-nums',
      }}
    >
      <span>{formatTriCount(diag.triCount)} tris</span>
      <span style={{ opacity: 0.4 }}>·</span>
      <span>{formatFileSize(diag.fileSizeBytes)}</span>
      <span style={{ opacity: 0.4 }}>·</span>
      <span title="Rough FFF estimate — actual time will vary">
        {formatPrintTime(diag.estimatedMinutes)}&thinsp;⚡
      </span>
    </p>
  )
}

function NumField({
  label, value, min, max, step = 0.5, onChange,
}: {
  label: string; value: number; min?: number; max?: number
  step?: number; onChange: (v: number) => void
}) {
  return (
    <label style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem', fontSize: '0.8rem' }}>
      <span style={{ color: MUTED }}>{label}</span>
      <input
        type="number"
        value={value}
        min={min}
        max={max}
        step={step}
        onChange={(e) => onChange(parseFloat(e.target.value) || 0)}
        style={fieldStyle}
      />
    </label>
  )
}

// ── Resolution selector ───────────────────────────────────────────────────────

const RESOLUTION_LABELS: Record<string, string> = {
  draft:    'Draft',
  standard: 'Standard',
  fine:     'Fine',
}

const RESOLUTION_HINTS: Record<string, string> = {
  draft:    'Faster render, looser details — good for test prints',
  standard: 'Balanced quality and speed (recommended)',
  fine:     'High detail, slower — use for final prints',
}

function ResolutionPicker({
  value,
  onChange,
}: {
  value: 'draft' | 'standard' | 'fine'
  onChange: (v: 'draft' | 'standard' | 'fine') => void
}) {
  const opts = ['draft', 'standard', 'fine'] as const
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
      <span style={{ fontSize: '0.8rem', color: MUTED }}>Resolution</span>
      <div style={{ display: 'flex', gap: '0.25rem' }}>
        {opts.map((r) => {
          const active = r === value
          return (
            <button
              key={r}
              onClick={() => onChange(r)}
              style={{
                flex:         1,
                padding:      '0.3rem 0.2rem',
                background:   active ? ACCENT : SURFACE_2,
                color:        active ? '#fff' : MUTED,
                border:       `1px solid ${active ? ACCENT : BORDER}`,
                borderRadius: '4px',
                cursor:       'pointer',
                fontSize:     '0.78rem',
                fontWeight:   active ? 600 : 400,
                transition:   'background 0.12s, color 0.12s',
              }}
            >
              {RESOLUTION_LABELS[r]}
            </button>
          )
        })}
      </div>
      <p style={{ margin: 0, fontSize: '0.72rem', color: MUTED, fontStyle: 'italic' }}>
        {RESOLUTION_HINTS[value]}
      </p>
    </div>
  )
}

// ── Cutout editor ─────────────────────────────────────────────────────────────

const CUTOUT_DEFAULTS: Record<CaseCutoutKind, Pick<CaseCutoutSpec, 'offsetMm' | 'riseFromFloorMm'>> = {
  'usb-c': { offsetMm: 0, riseFromFloorMm: 5 },
  'trrs':  { offsetMm: 0, riseFromFloorMm: 5 },
}

function CutoutEditor({
  cutouts, onChange,
}: {
  cutouts: ReadonlyArray<CaseCutoutSpec>
  onChange: (cutouts: CaseCutoutSpec[]) => void
}) {
  const sel: React.CSSProperties = { ...fieldStyle, padding: '0.2rem 0.3rem' }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
      {cutouts.map((c, i) => (
        <div
          key={i}
          style={{
            display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.35rem',
            padding: '0.5rem', background: SURFACE_2,
            border: `1px solid ${BORDER}`, borderRadius: '4px', position: 'relative',
          }}
        >
          <button
            onClick={() => onChange(cutouts.filter((_, idx) => idx !== i))}
            style={{ position: 'absolute', top: '0.25rem', right: '0.25rem',
              background: 'transparent', border: 'none', color: MUTED,
              cursor: 'pointer', fontSize: '0.9rem', lineHeight: 1 }}
            title="Remove cutout"
          >×</button>

          <label style={{ fontSize: '0.78rem', display: 'flex', flexDirection: 'column', gap: '0.15rem' }}>
            <span style={{ color: MUTED }}>Port</span>
            <select value={c.kind}
              onChange={(e) => {
                const kind = e.target.value as CaseCutoutKind
                onChange(cutouts.map((x, idx) => idx !== i ? x : { ...x, kind, ...CUTOUT_DEFAULTS[kind] }))
              }}
              style={sel}
            >
              <option value="usb-c">USB-C</option>
              <option value="trrs">TRRS</option>
            </select>
          </label>

          <label style={{ fontSize: '0.78rem', display: 'flex', flexDirection: 'column', gap: '0.15rem' }}>
            <span style={{ color: MUTED }}>Wall</span>
            <select value={c.side}
              onChange={(e) => onChange(cutouts.map((x, idx) => idx !== i ? x : { ...x, side: e.target.value as WallSide }))}
              style={sel}
            >
              <option value="front">Front</option>
              <option value="back">Back</option>
              <option value="left">Left</option>
              <option value="right">Right</option>
            </select>
          </label>

          <NumField label="Lateral offset (mm)" value={c.offsetMm} min={-80} max={80} step={1}
            onChange={(v) => onChange(cutouts.map((x, idx) => idx !== i ? x : { ...x, offsetMm: v }))}
          />
          <NumField label="Rise from floor (mm)" value={c.riseFromFloorMm} min={1} max={50} step={0.5}
            onChange={(v) => onChange(cutouts.map((x, idx) => idx !== i ? x : { ...x, riseFromFloorMm: v }))}
          />
        </div>
      ))}
      <button
        onClick={() => onChange([...cutouts, { kind: 'usb-c', side: 'front', offsetMm: 0, riseFromFloorMm: 5 }])}
        style={{ background: 'transparent', border: `1px dashed ${BORDER}`, borderRadius: '4px',
          color: MUTED, padding: '0.35rem', cursor: 'pointer', fontSize: '0.78rem' }}
      >
        + Add cutout
      </button>
    </div>
  )
}

// ── Export button ─────────────────────────────────────────────────────────────

function ExportButton({
  state,
  idleLabel,
  onClick,
}: {
  state:     ExportState
  idleLabel: string
  onClick:   () => void
}) {
  const label: Record<ExportState, string> = {
    idle:    idleLabel,
    running: 'Generating…',
    done:    '✓ Downloaded',
    error:   'Failed — retry',
  }
  return (
    <button
      className="btn-primary"
      onClick={onClick}
      disabled={state === 'running'}
      style={{ opacity: state === 'running' ? 0.65 : 1, justifyContent: 'center', width: '100%' }}
    >
      {state === 'running' && <Spinner />}
      {label[state]}
    </button>
  )
}

// ── Main panel ────────────────────────────────────────────────────────────────

export function ExportPanel() {
  const project           = useStore((s) => s.project)
  const setExportSettings = useStore((s) => s.setExportSettings)
  const setCaseSettings   = useStore((s) => s.setCaseSettings)
  const clearCaseSettings = useStore((s) => s.clearCaseSettings)

  const es = project.exportSettings
  const cs = project.caseSettings

  // ── Per-job export state ──────────────────────────────────────────────────

  const [keyfieldState,  setKeyfieldState]  = useState<ExportState>('idle')
  const [caseTopState,   setCaseTopState]   = useState<ExportState>('idle')
  const [caseBotState,   setCaseBotState]   = useState<ExportState>('idle')
  const [allPartsState,  setAllPartsState]  = useState<ExportState>('idle')

  // ── Per-job diagnostics (shown below each export button after success) ────

  const [keyfieldDiag,  setKeyfieldDiag]  = useState<ExportDiagnostics | null>(null)
  const [caseTopDiag,   setCaseTopDiag]   = useState<ExportDiagnostics | null>(null)
  const [caseBotDiag,   setCaseBotDiag]   = useState<ExportDiagnostics | null>(null)
  const [allPartsDiag,  setAllPartsDiag]  = useState<ExportDiagnostics | null>(null)

  // ── Shared error ──────────────────────────────────────────────────────────

  const [errorMsg, setErrorMsg] = useState<string | null>(null)

  // ── Safe filename fragment ─────────────────────────────────────────────────

  const safeName = project.name
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^a-z0-9-]/g, '') || 'keyphoria'

  // ── Export handlers ───────────────────────────────────────────────────────

  async function handleKeyfieldExport() {
    setKeyfieldState('running')
    setKeyfieldDiag(null)
    setErrorMsg(null)
    try {
      const triangles = await engine.generatePrintMesh(project)
      if (triangles.length === 0) throw new Error('No geometry generated — check layout settings.')
      setKeyfieldDiag(computeDiagnostics(triangles))
      exportSTL(triangles, `${safeName}-keyfield.stl`)
      setKeyfieldState('done')
      setTimeout(() => setKeyfieldState('idle'), 4000)
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : String(err))
      setKeyfieldState('error')
      setTimeout(() => setKeyfieldState('idle'), 5000)
    }
  }

  async function handleCaseExport(part: 'top' | 'bottom') {
    const [setState, setDiag] = part === 'top'
      ? [setCaseTopState, setCaseTopDiag] as const
      : [setCaseBotState, setCaseBotDiag] as const
    setState('running')
    setDiag(null)
    setErrorMsg(null)
    try {
      const triangles = await engine.generateCaseMesh(project, part)
      if (triangles.length === 0) throw new Error('No geometry generated — check case settings.')
      setDiag(computeDiagnostics(triangles))
      exportSTL(triangles, `${safeName}-case-${part}.stl`)
      setState('done')
      setTimeout(() => setState('idle'), 4000)
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : String(err))
      setState('error')
      setTimeout(() => setState('idle'), 5000)
    }
  }

  /**
   * Unified export: generate all active parts concurrently, merge, download.
   */
  async function handleUnifiedExport() {
    setAllPartsState('running')
    setAllPartsDiag(null)
    setErrorMsg(null)
    try {
      const jobs: Promise<Float32Array>[] = [engine.generatePrintMesh(project)]
      if (cs) {
        if (cs.exportPart === 'top'    || cs.exportPart === 'both') jobs.push(engine.generateCaseMesh(project, 'top'))
        if (cs.exportPart === 'bottom' || cs.exportPart === 'both') jobs.push(engine.generateCaseMesh(project, 'bottom'))
      }

      const parts = await Promise.all(jobs)
      const merged = concatTriangles(...parts)
      if (merged.length === 0) throw new Error('No geometry generated — check settings.')
      setAllPartsDiag(computeDiagnostics(merged))
      exportSTL(merged, `${safeName}-all-parts.stl`)
      setAllPartsState('done')
      setTimeout(() => setAllPartsState('idle'), 4000)
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : String(err))
      setAllPartsState('error')
      setTimeout(() => setAllPartsState('idle'), 5000)
    }
  }

  // ── Render ────────────────────────────────────────────────────────────────

  const divider = (
    <hr style={{ border: 'none', borderTop: `1px solid ${BORDER}`, margin: '0.25rem 0' }} />
  )

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>

      {/* ── Header ── */}
      <div>
        <p className="panel-title" style={{ marginBottom: 0 }}>Export</p>
        <p style={{ fontSize: '0.75rem', color: MUTED, marginTop: '0.25rem' }}>
          STL files for 3D printing
        </p>
      </div>

      {divider}

      {/* ── Export settings ── */}
      <section style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        <p className="panel-title" style={{ margin: 0 }}>Settings</p>

        {/* Resolution */}
        <ResolutionPicker
          value={es.resolution}
          onChange={(r) => setExportSettings({ resolution: r })}
        />

        {/* Socket tolerance */}
        <NumField
          label="Socket tolerance (mm)"
          value={es.socketTolerance}
          min={0}
          max={2}
          step={0.05}
          onChange={(v) => setExportSettings({ socketTolerance: Math.max(0, v) })}
        />
        <p style={{ margin: '-0.4rem 0 0', fontSize: '0.72rem', color: MUTED, fontStyle: 'italic' }}>
          Extra clearance added to switch cutouts. 0.10 mm recommended for FFF.
        </p>

        {/* Unified export (only shown when case is active) */}
        {cs && (
          <label style={{ display: 'flex', alignItems: 'flex-start', gap: '0.4rem', fontSize: '0.8rem', cursor: 'pointer' }}>
            <input
              type="checkbox"
              checked={es.unifiedExport}
              style={{ marginTop: '0.1rem' }}
              onChange={(e) => setExportSettings({ unifiedExport: e.target.checked })}
            />
            <span>
              <strong>Unified export</strong>
              <span style={{ color: MUTED }}> — merge all parts into one STL file</span>
            </span>
          </label>
        )}
      </section>

      {divider}

      {/* ── Unified export button (when mode is active) ── */}
      {cs && es.unifiedExport ? (
        <section style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <p className="panel-title" style={{ margin: 0 }}>All parts</p>
          <ExportButton
            state={allPartsState}
            idleLabel={`Export All Parts STL`}
            onClick={() => { void handleUnifiedExport() }}
          />
          {allPartsDiag && <DiagnosticsRow diag={allPartsDiag} />}
        </section>
      ) : (
        <>
          {/* ── Keyfield section ── */}
          <section style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <p className="panel-title" style={{ margin: 0 }}>Keyfield plate</p>
            <ExportButton
              state={keyfieldState}
              idleLabel="Export Keyfield STL"
              onClick={() => { void handleKeyfieldExport() }}
            />
            {keyfieldDiag && <DiagnosticsRow diag={keyfieldDiag} />}
          </section>

          {/* ── Case export buttons (only when case + split mode) ── */}
          {cs && (
            <section style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <p className="panel-title" style={{ margin: 0 }}>Case shells</p>
              {(cs.exportPart === 'top' || cs.exportPart === 'both') && (
                <>
                  <ExportButton
                    state={caseTopState}
                    idleLabel="Export Top Shell STL"
                    onClick={() => { void handleCaseExport('top') }}
                  />
                  {caseTopDiag && <DiagnosticsRow diag={caseTopDiag} />}
                </>
              )}
              {(cs.exportPart === 'bottom' || cs.exportPart === 'both') && (
                <>
                  <ExportButton
                    state={caseBotState}
                    idleLabel="Export Bottom Shell STL"
                    onClick={() => { void handleCaseExport('bottom') }}
                  />
                  {caseBotDiag && <DiagnosticsRow diag={caseBotDiag} />}
                </>
              )}
            </section>
          )}
        </>
      )}

      {/* ── Error ── */}
      {errorMsg && (
        <p style={{
          fontSize: '0.75rem',
          color: 'oklch(0.65 0.18 35)',
          background: 'oklch(0.25 0.08 35 / 0.3)',
          border: '1px solid oklch(0.45 0.15 35 / 0.4)',
          borderRadius: '4px',
          padding: '0.4rem 0.5rem',
          margin: 0,
          wordBreak: 'break-word',
        }}>
          {errorMsg}
        </p>
      )}

      {divider}

      {/* ── Case shell configuration ── */}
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

            {/* Viewport toggle */}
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
              <NumField label="Wall thickness (mm)" value={cs.wallThickness}
                min={1} max={10} onChange={(v) => setCaseSettings({ wallThickness: v })} />
              <NumField label="Floor thickness (mm)" value={cs.floorThickness}
                min={1} max={8} onChange={(v) => setCaseSettings({ floorThickness: v })} />
              <NumField label="Shell height (mm)" value={cs.shellHeight}
                min={5} max={40} onChange={(v) => setCaseSettings({ shellHeight: v })} />
              <NumField label="Corner radius (mm)" value={cs.cornerRadius}
                min={0} max={10} onChange={(v) => setCaseSettings({ cornerRadius: v })} />
              <NumField label="Lid split Y (mm)" value={cs.lidSeparationY}
                min={-10} max={10} step={0.5} onChange={(v) => setCaseSettings({ lidSeparationY: v })} />
            </div>

            {/* Alignment pins */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
              <NumField label="Pin radius (mm)" value={cs.pinRadius}
                min={0.8} max={4} step={0.1} onChange={(v) => setCaseSettings({ pinRadius: v })} />
              <NumField label="Pin height (mm)" value={cs.pinHeight}
                min={1} max={10} step={0.5} onChange={(v) => setCaseSettings({ pinHeight: v })} />
            </div>

            {/* Controller cavity */}
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.8rem', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={cs.includeControllerCavity}
                onChange={(e) => setCaseSettings({ includeControllerCavity: e.target.checked })}
              />
              <span>Controller cavity + M2 standoffs</span>
            </label>

            {/* Port cutouts */}
            <div>
              <p style={{ fontSize: '0.8rem', fontWeight: 600, color: TEXT, marginBottom: '0.35rem' }}>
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
          </div>
        )}
      </section>
    </div>
  )
}
