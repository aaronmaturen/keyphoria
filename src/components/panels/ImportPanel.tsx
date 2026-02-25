/**
 * ImportPanel — KLE JSON importer
 *
 * Two entry points:
 *   1. Preset picker — grouped dropdown of 22 bundled KLE layouts
 *   2. Paste textarea — bring your own KLE Raw Data JSON
 *
 * Both feed the same parse → summary → import pipeline.
 */

import { useState, useCallback } from 'react'
import { useStore } from '@/store'
import {
  parseKleString,
  summariseLayout,
  kleToInstances,
  KLE_PRESETS,
} from '@/features/kle'

// ── Helpers ───────────────────────────────────────────────────────────────────

const PLACEHOLDER = `Paste KLE Raw Data JSON here — e.g.

[["Q","W","E","R","T","Y","U","I","O","P"],
 [{"x":0.25},"A","S","D","F","G","H","J","K","L"],
 [{"x":0.75},"Z","X","C","V","B","N","M"]]`

const GROUPS = ['Standard Layouts', 'Complex Samples'] as const

// Pre-group once at module load (cheap)
const GROUPED = GROUPS.map((group) => ({
  group,
  presets: KLE_PRESETS.filter((p) => p.group === group),
}))

// ── Component ─────────────────────────────────────────────────────────────────

export function ImportPanel() {
  const surface          = useStore((s) => s.project.surface)
  const importKleLayout  = useStore((s) => s.importKleLayout)

  const [text,     setText]     = useState('')
  const [error,    setError]    = useState<string | null>(null)
  const [summary,  setSummary]  = useState<ReturnType<typeof summariseLayout> | null>(null)
  const [imported, setImported] = useState(false)

  // ── Parse handler (shared by textarea + preset picker) ───────────────────
  const handleText = useCallback((value: string) => {
    setText(value)
    setImported(false)

    if (!value.trim()) {
      setError(null)
      setSummary(null)
      return
    }

    const result = parseKleString(value)
    if (!result.ok) {
      setError(result.error)
      setSummary(null)
    } else {
      setError(null)
      setSummary(summariseLayout(result.layout))
    }
  }, [])

  // ── Preset picker ─────────────────────────────────────────────────────────
  const handlePreset = useCallback(
    (e: React.ChangeEvent<HTMLSelectElement>) => {
      const name = e.target.value
      if (!name) return
      const preset = KLE_PRESETS.find((p) => p.name === name)
      if (!preset) return
      // Serialise back to pretty JSON so the textarea is readable / editable
      const json = JSON.stringify(preset.data, null, 2)
      handleText(json)
    },
    [handleText],
  )

  // ── Import ────────────────────────────────────────────────────────────────
  const handleImport = useCallback(() => {
    const result = parseKleString(text)
    if (!result.ok) return
    const instances = kleToInstances(result.layout, surface)
    importKleLayout(instances)
    setImported(true)
  }, [text, surface, importKleLayout])

  // ── Clear ─────────────────────────────────────────────────────────────────
  const handleClear = useCallback(() => {
    setText('')
    setError(null)
    setSummary(null)
    setImported(false)
  }, [])

  const canImport = !error && summary !== null && summary.keyCount > 0

  return (
    <section className="panel">
      <h2 className="panel-heading">Import KLE</h2>

      {/* ── Preset picker ────────────────────────────────────────────────── */}
      <div className="mb-3">
        <label className="panel-label mb-1 block">Preset layout</label>
        <select
          defaultValue=""
          onChange={handlePreset}
          className="
            w-full rounded-md border border-white/10
            bg-gulf-900 px-3 py-1.5
            text-sm text-gulf-200
            focus:outline-none focus:ring-1 focus:ring-orange-400
          "
        >
          <option value="" disabled>Select a preset…</option>
          {GROUPED.map(({ group, presets }) => (
            <optgroup key={group} label={group}>
              {presets.map((p) => (
                <option key={p.name} value={p.name}>
                  {p.name}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
      </div>

      {/* ── Divider ──────────────────────────────────────────────────────── */}
      <div className="relative mb-3 flex items-center gap-2">
        <div className="h-px flex-1 bg-white/10" />
        <span className="text-xs text-gulf-600">or paste Raw Data</span>
        <div className="h-px flex-1 bg-white/10" />
      </div>

      {/* ── Textarea ─────────────────────────────────────────────────────── */}
      <textarea
        value={text}
        onChange={(e) => handleText(e.target.value)}
        placeholder={PLACEHOLDER}
        spellCheck={false}
        rows={7}
        className="
          w-full resize-y rounded-md border border-white/10
          bg-white/5 px-3 py-2
          font-mono text-xs text-gulf-50 placeholder-gulf-500
          focus:outline-none focus:ring-1 focus:ring-orange-400
        "
      />

      {/* ── Error banner ─────────────────────────────────────────────────── */}
      {error && (
        <p className="mt-1 rounded bg-red-900/50 px-3 py-1.5 text-xs text-red-300">
          {error}
        </p>
      )}

      {/* ── Summary card ─────────────────────────────────────────────────── */}
      {summary && !error && (
        <div className="mt-2 rounded-md border border-white/10 bg-white/5 px-3 py-2 text-xs">
          <div className="mb-1.5 font-semibold text-gulf-200">Layout Preview</div>
          <dl className="grid grid-cols-2 gap-x-4 gap-y-0.5 text-gulf-400">
            <dt>Keys</dt>
            <dd className="text-right font-mono text-gulf-200">{summary.keyCount}</dd>

            <dt>Rows</dt>
            <dd className="text-right font-mono text-gulf-200">{summary.rowCount}</dd>

            <dt>Width</dt>
            <dd className="text-right font-mono text-gulf-200">{summary.maxWidth}u</dd>

            <dt>Height</dt>
            <dd className="text-right font-mono text-gulf-200">{summary.maxHeight}u</dd>

            <dt>Rotation</dt>
            <dd className="text-right font-mono text-gulf-200">
              {summary.hasRotation ? '✓ yes' : '—'}
            </dd>

            <dt>Surface</dt>
            <dd className="text-right font-mono text-gulf-200">{surface.kind}</dd>
          </dl>
        </div>
      )}

      {/* ── Success banner ───────────────────────────────────────────────── */}
      {imported && (
        <p className="mt-1 rounded bg-teal-900/50 px-3 py-1.5 text-xs text-teal-300">
          ✓ Imported — {summary?.keyCount} keys placed on {surface.kind} surface.
        </p>
      )}

      {/* ── Action row ───────────────────────────────────────────────────── */}
      <div className="mt-3 flex gap-2">
        <button
          onClick={handleImport}
          disabled={!canImport}
          className="
            flex-1 rounded-md bg-orange-500 px-3 py-1.5
            text-sm font-semibold text-white transition-colors
            hover:bg-orange-400 active:bg-orange-600
            disabled:cursor-not-allowed disabled:opacity-40
          "
        >
          Import Layout
        </button>

        {text && (
          <button
            onClick={handleClear}
            className="
              rounded-md border border-white/10 px-3 py-1.5
              text-sm text-gulf-400 transition-colors
              hover:border-white/20 hover:text-gulf-200
            "
          >
            Clear
          </button>
        )}
      </div>

      {/* ── Help text ────────────────────────────────────────────────────── */}
      <p className="mt-2 text-xs text-gulf-500">
        Custom layouts: export from{' '}
        <a
          href="https://keyboard-layout-editor.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-orange-400 underline-offset-2 hover:underline"
        >
          keyboard-layout-editor.com
        </a>
        {' '}→ Raw Data tab, then paste above.
      </p>
    </section>
  )
}
