/**
 * TransformPanel — global layout transform controls
 *
 * Controls layout settings stored in project.layoutSettings.
 * Changes are applied immediately (live-update via getEffectivePosition).
 *
 * Current controls:
 *   Row stagger — per-row X offset in key units
 *   Split mode  — separate left/right halves with adjustable gap
 *   Tenting     — displayed but marked "coming soon" (Phase 5)
 */

import { useStore } from '@/store'

export function TransformPanel() {
  const settings         = useStore((s) => s.project.layoutSettings)
  const setLayoutSettings = useStore((s) => s.setLayoutSettings)

  return (
    <section className="panel">
      <h2 className="panel-heading">Global Transforms</h2>

      {/* ── Row stagger ─────────────────────────────────────────────────── */}
      <div className="space-y-1">
        <div className="flex items-center justify-between">
          <label className="panel-label">Row stagger</label>
          <span className="font-mono text-xs text-gulf-300">
            {settings.rowStagger.toFixed(2)}u
          </span>
        </div>
        <input
          type="range"
          min={0}
          max={0.5}
          step={0.05}
          value={settings.rowStagger}
          onChange={(e) =>
            setLayoutSettings({ rowStagger: parseFloat(e.target.value) })
          }
          className="slider w-full"
        />
        <div className="flex justify-between text-xs text-gulf-600">
          <span>0 (ortho)</span>
          <span>0.25 (standard)</span>
          <span>0.5</span>
        </div>
      </div>

      {/* ── Split mode ──────────────────────────────────────────────────── */}
      <div className="mt-4 space-y-2">
        <div className="flex items-center justify-between">
          <label className="panel-label">Split layout</label>
          <button
            role="switch"
            aria-checked={settings.splitMode}
            onClick={() => setLayoutSettings({ splitMode: !settings.splitMode })}
            className={`
              relative inline-flex h-5 w-9 shrink-0 cursor-pointer
              rounded-full border-2 border-transparent
              transition-colors duration-200
              ${settings.splitMode ? 'bg-orange-500' : 'bg-white/20'}
            `}
          >
            <span
              className={`
                pointer-events-none inline-block h-4 w-4 rounded-full bg-white shadow
                transition-transform duration-200
                ${settings.splitMode ? 'translate-x-4' : 'translate-x-0'}
              `}
            />
          </button>
        </div>

        {settings.splitMode && (
          <div className="space-y-1">
            <div className="flex items-center justify-between">
              <label className="panel-label">Split gap</label>
              <span className="font-mono text-xs text-gulf-300">
                {settings.splitGap.toFixed(0)} mm
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={80}
              step={2}
              value={settings.splitGap}
              onChange={(e) =>
                setLayoutSettings({ splitGap: parseFloat(e.target.value) })
              }
              className="slider w-full"
            />
          </div>
        )}
      </div>

      {/* ── Tenting (future) ────────────────────────────────────────────── */}
      <div className="mt-4 space-y-1 opacity-50">
        <div className="flex items-center justify-between">
          <label className="panel-label">Tenting angle</label>
          <span className="font-mono text-xs text-gulf-500">
            {settings.tentDeg.toFixed(0)}° — coming in Phase 5
          </span>
        </div>
        <input
          type="range"
          min={0}
          max={30}
          step={1}
          value={settings.tentDeg}
          disabled
          className="slider w-full cursor-not-allowed"
        />
      </div>
    </section>
  )
}
