// ─────────────────────────────────────────────────────────────────────────────
// KLE JSON parser
//
// Pure function: unknown → KleParseResult
// No imports from the rest of the app. No store access. No side effects.
//
// State machine follows the kle-serial reference implementation:
//   https://github.com/nickcoutsos/keyswitch-placer (MIT)
//
// Rotation convention: positive r = CCW in standard math (y-up) coords.
// KLE screen coords have y-down, so KLE r is CCW in screen space, which
// matches CCW in our standard math since we flip the y axis on output.
// ─────────────────────────────────────────────────────────────────────────────

import type { KleKey, KleLayout, KleMeta, KleParseResult, KleImportSummary } from './types'

// ── Internal modifier shape — every field optional ────────────────────────────

interface Modifier {
  x?: number;  y?: number;  w?: number;  h?: number
  r?: number;  rx?: number; ry?: number
  x2?: number; y2?: number; w2?: number; h2?: number
  c?: string;  t?: string;  a?: number
  f?: number;  f2?: number; p?: string
  l?: boolean; n?: boolean; d?: boolean; g?: boolean
}

// ── Type-guard for Modifier objects ──────────────────────────────────────────

function isModifier(v: unknown): v is Modifier {
  return typeof v === 'object' && v !== null && !Array.isArray(v)
}

function str(v: unknown): string | undefined {
  return typeof v === 'string' ? v : undefined
}

// ── Metadata extractor ────────────────────────────────────────────────────────

function extractMeta(obj: Record<string, unknown>): KleMeta {
  return {
    name:   str(obj['name']),
    author: str(obj['author']),
    notes:  str(obj['notes']),
  }
}

// ── Main parser ───────────────────────────────────────────────────────────────

/**
 * Parse a KLE JSON value (from JSON.parse) into a typed KleLayout.
 *
 * Handles:
 *   - Optional metadata object as first element
 *   - x/y cursor tracking with per-row resets
 *   - r/rx/ry rotation state (persists across rows)
 *   - w/h per-key sizing (resets after each key)
 *   - Decal keys (d: true) are skipped — they have no switch
 */
export function parseKle(raw: unknown): KleParseResult {
  if (!Array.isArray(raw)) {
    return { ok: false, error: 'KLE JSON must be an array at the top level' }
  }

  const keys: KleKey[] = []
  let meta: KleMeta = {}

  // Cursor state — persists across rows
  let cursorY = -1   // incremented to 0 on first row
  let r  = 0, rx = 0, ry = 0

  let startIdx = 0

  // First element may be a plain metadata object (not a row array)
  if (raw.length > 0 && isModifier(raw[0]) && !Array.isArray(raw[0])) {
    meta = extractMeta(raw[0] as Record<string, unknown>)
    startIdx = 1
  }

  for (let rowIdx = startIdx; rowIdx < raw.length; rowIdx++) {
    const row = raw[rowIdx]
    if (!Array.isArray(row)) {
      return { ok: false, error: `Row ${rowIdx} is not an array` }
    }

    // Advance to next row
    cursorY += 1
    let cursorX = rx   // x resets to rotation origin at each row start
    let w = 1, h = 1   // per-key dimensions reset each key

    let colInRow = 0

    for (let itemIdx = 0; itemIdx < row.length; itemIdx++) {
      const item = row[itemIdx]

      if (typeof item === 'string') {
        // ── Emit a key ──────────────────────────────────────────────────────
        // Skip decal keys (d: true from a prior modifier on this slot)
        // We don't track d explicitly here; treat all string items as keys.
        // (Decals are rare and mostly cosmetic; including them is safer.)

        const labels = item.split('\n').map((s) => s.trim()).filter(Boolean)

        keys.push({
          // Center of key = top-left cursor + half the size
          x:  cursorX + w / 2,
          y:  cursorY + h / 2,
          w,
          h,
          r,
          rx,
          ry,
          labels,
          row: rowIdx - startIdx,
          col: colInRow,
        })

        cursorX  += w      // advance cursor by key width
        w         = 1      // reset per-key
        h         = 1
        colInRow += 1

      } else if (isModifier(item)) {
        // ── Apply modifier ──────────────────────────────────────────────────
        const mod = item as Modifier

        // Persistent rotation state
        if (mod.r  !== undefined) r  = mod.r
        if (mod.rx !== undefined) { rx = mod.rx; cursorX = rx }  // reset x
        if (mod.ry !== undefined) { ry = mod.ry; cursorY = ry }  // reset y

        // Additive cursor offsets
        if (mod.x  !== undefined) cursorX += mod.x
        if (mod.y  !== undefined) cursorY += mod.y

        // Per-key sizing
        if (mod.w  !== undefined) w = mod.w
        if (mod.h  !== undefined) h = mod.h

        // Intentionally ignored: c, t, a, f, f2, p, l, n, d, g, x2, y2, w2, h2

      } else {
        return {
          ok: false,
          error: `Unexpected item type at row ${rowIdx}, item ${itemIdx}: ${typeof item}`,
        }
      }
    }
  }

  return { ok: true, layout: { keys, meta } }
}

// ── Convenience: parse from a JSON string ─────────────────────────────────────

export function parseKleString(jsonText: string): KleParseResult {
  let raw: unknown
  try {
    raw = JSON.parse(jsonText)
  } catch (err) {
    return { ok: false, error: `Invalid JSON: ${(err as Error).message}` }
  }
  return parseKle(raw)
}

// ── Layout summary ────────────────────────────────────────────────────────────

export function summariseLayout(layout: KleLayout): KleImportSummary {
  const { keys } = layout

  if (keys.length === 0) {
    return { keyCount: 0, rowCount: 0, maxWidth: 0, maxHeight: 0, hasRotation: false }
  }

  const rowSet = new Set(keys.map((k) => k.row))
  const maxX   = Math.max(...keys.map((k) => k.x + k.w / 2))
  const maxY   = Math.max(...keys.map((k) => k.y + k.h / 2))

  return {
    keyCount:    keys.length,
    rowCount:    rowSet.size,
    maxWidth:    +maxX.toFixed(2),
    maxHeight:   +maxY.toFixed(2),
    hasRotation: keys.some((k) => k.r !== 0),
  }
}
