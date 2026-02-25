// ─────────────────────────────────────────────────────────────────────────────
// KLE type definitions
//
// Keyboard Layout Editor (keyboard-layout-editor.com) JSON format.
// These types describe the PARSED output, not the raw JSON shape.
// ─────────────────────────────────────────────────────────────────────────────

/** A single key as parsed from KLE JSON, in KLE key-unit coordinates. */
export interface KleKey {
  /** Center X position in key units */
  readonly x:  number
  /** Center Y position in key units (Y increases downward in KLE) */
  readonly y:  number
  /** Width in key units (1 = 1u) */
  readonly w:  number
  /** Height in key units (1 = 1u) */
  readonly h:  number
  /** Rotation angle in degrees (positive = CCW in standard math convention) */
  readonly r:  number
  /** Rotation origin X in key units */
  readonly rx: number
  /** Rotation origin Y in key units */
  readonly ry: number
  /** KLE legend text (split on \n; index 0 = top-left legend) */
  readonly labels: readonly string[]
  /** Row index (0-based, increments on each KLE row) */
  readonly row: number
  /** Column index within the row (0-based) */
  readonly col: number
}

/** Metadata extracted from the KLE first-row object (if present). */
export interface KleMeta {
  readonly name?:   string
  readonly author?: string
  readonly notes?:  string
}

/** The full parsed KLE layout. */
export interface KleLayout {
  readonly keys: readonly KleKey[]
  readonly meta: KleMeta
}

/** Discriminated result of a KLE parse attempt. */
export type KleParseResult =
  | { readonly ok: true;  readonly layout: KleLayout }
  | { readonly ok: false; readonly error: string }

/** Summary stats shown in the import preview UI. */
export interface KleImportSummary {
  readonly keyCount:  number
  readonly rowCount:  number
  readonly maxWidth:  number   // key units
  readonly maxHeight: number   // key units
  readonly hasRotation: boolean
}
