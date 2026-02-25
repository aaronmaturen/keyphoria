import { describe, it, expect } from 'vitest'
import { parseKle, parseKleString, summariseLayout } from '../parser'
import { kleToInstances } from '../converter'
import { KLE_PRESETS } from '../presets'
import type { KleLayout } from '../types'
import type { PlaneSurface } from '@/types'

// ─────────────────────────────────────────────────────────────────────────────
// Fixtures
// ─────────────────────────────────────────────────────────────────────────────

/** Standard QWERTY top row — 10 keys, no modifiers */
const SIMPLE_ROW = [['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P']]

/** Two-row layout with stagger */
const STAGGERED: unknown = [
  ['Q', 'W', 'E', 'R', 'T'],
  [{ x: 0.25 }, 'A', 'S', 'D', 'F'],
]

/** Wide key + offset key — Tab(1.5u) Q W E(1.25u) = 4 keys */
const WITH_SIZE: unknown = [
  [{ w: 1.5 }, 'Tab', 'Q', 'W', { w: 1.25 }, 'E'],
]

/** Rotated cluster — canonical Ergodox-style snippet */
const ROTATED: unknown = [
  [{ r: 15, rx: 6, ry: 3, y: -1, x: 1 }, 'T', 'G'],
  [{ r: 15, rx: 6, ry: 3, x: 1.5 }, 'B'],
]

/**
 * KLE with metadata — leading plain object, NOT wrapped in an array.
 * Format: [metaObject, row, row, ...]
 */
const WITH_META: unknown = [
  { name: 'Test Board', author: 'tester' },
  ['A', 'B', 'C'],
]

// ─────────────────────────────────────────────────────────────────────────────
// parseKle — structural tests
// ─────────────────────────────────────────────────────────────────────────────

describe('parseKle — error cases', () => {
  it('rejects non-array input', () => {
    const r = parseKle('not an array')
    expect(r.ok).toBe(false)
    if (!r.ok) expect(r.error).toMatch(/array/)
  })

  it('rejects a row that is not an array', () => {
    const r = parseKle([42])
    expect(r.ok).toBe(false)
    if (!r.ok) expect(r.error).toMatch(/Row 0/)
  })

  it('rejects an unexpected item type in a row', () => {
    const r = parseKle([[42]])
    expect(r.ok).toBe(false)
    if (!r.ok) expect(r.error).toMatch(/Unexpected item type/)
  })
})

// ─────────────────────────────────────────────────────────────────────────────
// parseKle — key count
// ─────────────────────────────────────────────────────────────────────────────

describe('parseKle — key count', () => {
  it('parses a single row of 10 keys', () => {
    const r = parseKle(SIMPLE_ROW)
    expect(r.ok).toBe(true)
    if (!r.ok) return
    expect(r.layout.keys).toHaveLength(10)
  })

  it('parses a staggered two-row layout (9 keys)', () => {
    const r = parseKle(STAGGERED)
    expect(r.ok).toBe(true)
    if (!r.ok) return
    expect(r.layout.keys).toHaveLength(9)
  })

  it('parses wide keys correctly (4 keys: Tab Q W E)', () => {
    const r = parseKle(WITH_SIZE)
    expect(r.ok).toBe(true)
    if (!r.ok) return
    expect(r.layout.keys).toHaveLength(4)
  })

  it('parses rotated cluster (3 keys)', () => {
    const r = parseKle(ROTATED)
    expect(r.ok).toBe(true)
    if (!r.ok) return
    expect(r.layout.keys).toHaveLength(3)
  })
})

// ─────────────────────────────────────────────────────────────────────────────
// parseKle — cursor / positions
// ─────────────────────────────────────────────────────────────────────────────

describe('parseKle — positions', () => {
  it('places first key at (0.5, 0.5) for a 1u key', () => {
    const r = parseKle(SIMPLE_ROW)
    expect(r.ok).toBe(true)
    if (!r.ok) return
    const k = r.layout.keys[0]!
    expect(k.x).toBeCloseTo(0.5)
    expect(k.y).toBeCloseTo(0.5)
  })

  it('advances x by 1 per key', () => {
    const r = parseKle(SIMPLE_ROW)
    expect(r.ok).toBe(true)
    if (!r.ok) return
    r.layout.keys.forEach((k, i) => {
      expect(k.x).toBeCloseTo(0.5 + i)
    })
  })

  it('increments y by 1 per row', () => {
    const r = parseKle(STAGGERED)
    expect(r.ok).toBe(true)
    if (!r.ok) return
    const row0 = r.layout.keys.filter((k) => k.row === 0)
    const row1 = r.layout.keys.filter((k) => k.row === 1)
    expect(row0[0]!.y).toBeCloseTo(0.5)
    expect(row1[0]!.y).toBeCloseTo(1.5)
  })

  it('applies x offset modifier', () => {
    const r = parseKle(STAGGERED)
    expect(r.ok).toBe(true)
    if (!r.ok) return
    const row1 = r.layout.keys.filter((k) => k.row === 1)
    // First key in row1: x = 0 + 0.25 (offset) + 0.5 (half-key) = 0.75
    expect(row1[0]!.x).toBeCloseTo(0.75)
  })

  it('sets key width from w modifier', () => {
    const r = parseKle(WITH_SIZE)
    expect(r.ok).toBe(true)
    if (!r.ok) return
    const tab = r.layout.keys[0]!   // Tab = 1.5u
    const e   = r.layout.keys[3]!   // E = 1.25u (index 3, after Tab/Q/W)
    expect(tab.w).toBe(1.5)
    expect(e.w).toBe(1.25)
  })

  it('resets w to 1 after a wide key', () => {
    const r = parseKle(WITH_SIZE)
    expect(r.ok).toBe(true)
    if (!r.ok) return
    // Key after Tab (Q) should be w=1
    const q = r.layout.keys[1]!
    expect(q.w).toBe(1)
  })

  it('Tab x-centre accounts for 1.5u width', () => {
    const r = parseKle(WITH_SIZE)
    expect(r.ok).toBe(true)
    if (!r.ok) return
    const tab = r.layout.keys[0]!
    expect(tab.x).toBeCloseTo(0.75)   // 0 + 1.5/2
  })
})

// ─────────────────────────────────────────────────────────────────────────────
// parseKle — rotation
// ─────────────────────────────────────────────────────────────────────────────

describe('parseKle — rotation', () => {
  it('stores rotation angle on keys in a rotated cluster', () => {
    const r = parseKle(ROTATED)
    expect(r.ok).toBe(true)
    if (!r.ok) return
    expect(r.layout.keys.every((k) => k.r === 15)).toBe(true)
  })

  it('stores correct rotation origin on rotated keys', () => {
    const r = parseKle(ROTATED)
    expect(r.ok).toBe(true)
    if (!r.ok) return
    expect(r.layout.keys[0]!.rx).toBe(6)
    expect(r.layout.keys[0]!.ry).toBe(3)
  })

  it('resets x to rx when rx modifier is set', () => {
    // After the rx:6 modifier, cursor x should start at 6 + x_offset
    const r = parseKle(ROTATED)
    expect(r.ok).toBe(true)
    if (!r.ok) return
    const t = r.layout.keys[0]!
    // cursor = rx(6) + x(1) + w/2(0.5) = 7.5
    expect(t.x).toBeCloseTo(7.5)
  })

  it('resets y to ry when ry modifier is set', () => {
    const r = parseKle(ROTATED)
    expect(r.ok).toBe(true)
    if (!r.ok) return
    const t = r.layout.keys[0]!
    // cursor y = ry(3) + y(-1) + h/2(0.5) = 2.5
    expect(t.y).toBeCloseTo(2.5)
  })
})

// ─────────────────────────────────────────────────────────────────────────────
// parseKle — labels
// ─────────────────────────────────────────────────────────────────────────────

describe('parseKle — labels', () => {
  it('stores single-line label', () => {
    const r = parseKle(SIMPLE_ROW)
    expect(r.ok).toBe(true)
    if (!r.ok) return
    expect(r.layout.keys[0]!.labels).toEqual(['Q'])
  })

  it('splits multi-line labels on \\n', () => {
    const r = parseKle([['A\nB\nC']])
    expect(r.ok).toBe(true)
    if (!r.ok) return
    expect(r.layout.keys[0]!.labels).toEqual(['A', 'B', 'C'])
  })
})

// ─────────────────────────────────────────────────────────────────────────────
// parseKle — metadata
// ─────────────────────────────────────────────────────────────────────────────

describe('parseKle — metadata', () => {
  it('extracts name and author from metadata row', () => {
    const r = parseKle(WITH_META)
    expect(r.ok).toBe(true)
    if (!r.ok) return
    expect(r.layout.meta.name).toBe('Test Board')
    expect(r.layout.meta.author).toBe('tester')
  })

  it('does not count the metadata row as keys', () => {
    const r = parseKle(WITH_META)
    expect(r.ok).toBe(true)
    if (!r.ok) return
    expect(r.layout.keys).toHaveLength(3)
  })
})

// ─────────────────────────────────────────────────────────────────────────────
// parseKleString
// ─────────────────────────────────────────────────────────────────────────────

describe('parseKleString', () => {
  it('rejects invalid JSON', () => {
    const r = parseKleString('{bad json')
    expect(r.ok).toBe(false)
    if (!r.ok) expect(r.error).toMatch(/Invalid JSON/)
  })

  it('parses valid JSON string', () => {
    const r = parseKleString(JSON.stringify(SIMPLE_ROW))
    expect(r.ok).toBe(true)
    if (!r.ok) return
    expect(r.layout.keys).toHaveLength(10)
  })
})

// ─────────────────────────────────────────────────────────────────────────────
// summariseLayout
// ─────────────────────────────────────────────────────────────────────────────

describe('summariseLayout', () => {
  it('returns zero stats for empty layout', () => {
    const s = summariseLayout({ keys: [], meta: {} })
    expect(s.keyCount).toBe(0)
    expect(s.rowCount).toBe(0)
  })

  it('counts keys and rows correctly', () => {
    const r = parseKle(STAGGERED)
    expect(r.ok).toBe(true)
    if (!r.ok) return
    const s = summariseLayout(r.layout)
    expect(s.keyCount).toBe(9)
    expect(s.rowCount).toBe(2)
  })

  it('detects rotation', () => {
    const rRot = parseKle(ROTATED)
    const rFlat = parseKle(SIMPLE_ROW)
    expect(rRot.ok && rFlat.ok).toBe(true)
    if (!rRot.ok || !rFlat.ok) return
    expect(summariseLayout(rRot.layout).hasRotation).toBe(true)
    expect(summariseLayout(rFlat.layout).hasRotation).toBe(false)
  })
})

// ─────────────────────────────────────────────────────────────────────────────
// kleToInstances — plane surface
// ─────────────────────────────────────────────────────────────────────────────

const PLANE_SURFACE: PlaneSurface = { kind: 'plane', width: 300, depth: 120 }

describe('kleToInstances — plane', () => {
  it('produces the same number of instances as keys', () => {
    const r = parseKle(SIMPLE_ROW)
    expect(r.ok).toBe(true)
    if (!r.ok) return
    const instances = kleToInstances(r.layout, PLANE_SURFACE)
    expect(instances).toHaveLength(10)
  })

  it('centres the layout at origin (mean x ≈ 0)', () => {
    const r = parseKle(SIMPLE_ROW)
    expect(r.ok).toBe(true)
    if (!r.ok) return
    const instances = kleToInstances(r.layout, PLANE_SURFACE)
    const xs = instances.map((i) => i.transform.position.x)
    const mean = xs.reduce((a, b) => a + b, 0) / xs.length
    expect(mean).toBeCloseTo(0, 1)
  })

  it('preserves uWidth and uHeight from KLE', () => {
    const r = parseKle(WITH_SIZE)
    expect(r.ok).toBe(true)
    if (!r.ok) return
    const instances = kleToInstances(r.layout, PLANE_SURFACE)
    expect(instances[0]!.uWidth).toBeCloseTo(1.5)    // Tab
    expect(instances[3]!.uWidth).toBeCloseTo(1.25)   // E (index 3)
  })

  it('assigns row and col from KLE row/col', () => {
    const r = parseKle(STAGGERED)
    expect(r.ok).toBe(true)
    if (!r.ok) return
    const instances = kleToInstances(r.layout, PLANE_SURFACE)
    expect(instances[0]!.row).toBe(0)
    expect(instances[0]!.col).toBe(0)
    expect(instances[5]!.row).toBe(1)
    expect(instances[5]!.col).toBe(0)
  })

  it('returns empty array for empty layout', () => {
    const empty: KleLayout = { keys: [], meta: {} }
    expect(kleToInstances(empty, PLANE_SURFACE)).toHaveLength(0)
  })
})

// ─────────────────────────────────────────────────────────────────────────────
// Bundled presets — all 22 must parse without error
// ─────────────────────────────────────────────────────────────────────────────

describe('KLE_PRESETS — all presets parse successfully', () => {
  it('has 22 bundled presets', () => {
    expect(KLE_PRESETS).toHaveLength(22)
  })

  it('contains both groups', () => {
    const groups = new Set(KLE_PRESETS.map((p) => p.group))
    expect(groups).toContain('Standard Layouts')
    expect(groups).toContain('Complex Samples')
  })

  KLE_PRESETS.forEach((preset) => {
    it(`"${preset.name}" parses without error`, () => {
      const result = parseKle(preset.data)
      expect(result.ok).toBe(true)
      if (!result.ok) return
      // Every non-blank preset should have at least one key (Blank Layout is empty)
      if (preset.name !== 'Blank Layout') {
        expect(result.layout.keys.length).toBeGreaterThan(0)
      }
    })
  })
})

// ─────────────────────────────────────────────────────────────────────────────
// Row/col indexing
// ─────────────────────────────────────────────────────────────────────────────

describe('row/col indexing', () => {
  it('row index matches KLE row', () => {
    const r = parseKle(STAGGERED)
    expect(r.ok).toBe(true)
    if (!r.ok) return
    expect(r.layout.keys[0]!.row).toBe(0)
    expect(r.layout.keys[5]!.row).toBe(1)
  })

  it('col index increments within each row', () => {
    const r = parseKle(STAGGERED)
    expect(r.ok).toBe(true)
    if (!r.ok) return
    const row0 = r.layout.keys.filter((k) => k.row === 0)
    row0.forEach((k, i) => expect(k.col).toBe(i))
  })
})
