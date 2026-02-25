// ─────────────────────────────────────────────────────────────────────────────
// SDF Boolean operations
// Each takes SdfFns and returns a new SdfFn.
// ─────────────────────────────────────────────────────────────────────────────

import type { SdfFn } from './types'

/** Union: the surface of A or B (minimum distance) */
export function opUnion(a: SdfFn, b: SdfFn): SdfFn {
  return (p) => Math.min(a(p), b(p))
}

/**
 * Subtract cutter from base.
 * Points inside cutter are removed from base.
 */
export function opSubtract(base: SdfFn, cutter: SdfFn): SdfFn {
  return (p) => Math.max(base(p), -cutter(p))
}

/** Intersection: only the region inside both A and B */
export function opIntersect(a: SdfFn, b: SdfFn): SdfFn {
  return (p) => Math.max(a(p), b(p))
}

/**
 * Smooth union with blending radius k.
 * Creates a continuous fillet where A and B meet.
 * k = 0 degenerates to opUnion.
 */
export function opSmoothUnion(a: SdfFn, b: SdfFn, k: number): SdfFn {
  return (p) => {
    const da = a(p)
    const db = b(p)
    const h = Math.max(k - Math.abs(da - db), 0) / k
    return Math.min(da, db) - h * h * k * 0.25
  }
}

/**
 * Smooth subtract: like opSubtract but with a rounded edge at the cut.
 */
export function opSmoothSubtract(base: SdfFn, cutter: SdfFn, k: number): SdfFn {
  return (p) => {
    const da = base(p)
    const db = cutter(p)
    const h = Math.max(k - Math.abs(-db - da), 0) / k
    return Math.max(da, -db) + h * h * k * 0.25
  }
}

/** Reduce an array of SDFs into a single union */
export function opUnionAll(sdfs: SdfFn[]): SdfFn {
  if (sdfs.length === 0) return () => Infinity
  if (sdfs.length === 1) return sdfs[0]!
  return sdfs.reduce(opUnion)
}

/** Subtract all cutters from a base SDF */
export function opSubtractAll(base: SdfFn, cutters: SdfFn[]): SdfFn {
  return cutters.reduce(opSubtract, base)
}
