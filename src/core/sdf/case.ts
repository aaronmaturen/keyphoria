// ─────────────────────────────────────────────────────────────────────────────
// SDF Case builder — Phase 5
//
// Pure geometry layer.  No Three.js, no React, no UI state.
//
// Two independent watertight manifolds:
//
//   buildBottomShell — open-top U-tray (walls + floor)
//     • consistent wall/floor thickness via SDF offset arithmetic:
//         shell = opSubtract(offsetOut(surface, wt), surface)
//         i.e. the inner cavity is simply the inset surface.
//     • four alignment-pin bosses on the top rim (rise upward into the plate)
//     • param-driven USB-C / TRRS cutouts through the walls
//     • optional M2 standoff bosses + controller PCB pocket
//
//   buildTopShell — key plate + seating lip + alignment-pin sockets
//     • the keyfield SDF (slab with switch cutouts) is passed in
//     • a seating lip descends from the plate bottom into the shell opening
//     • four blind-hole sockets at the same corners as the bosses
//
// Coordinate convention (shared with scene.ts):
//   • Y-up
//   • Key plate is centred at Y = 0, occupies Y ∈ [−plateHy, +plateHy]
//   • lidSeparationY: the Y-level of the shell's top rim (= split line)
//     Default = −plateHy (shell rim flush with plate bottom face)
//
// Alignment-pin geometry (boss on rim / socket in plate):
//   When lidSeparationY = −plateHy (default):
//     - Shell rim is at Y = −plateHy   (plate bottom face)
//     - Bosses rise from rim: Y ∈ [−plateHy, −plateHy + pinHeight]
//     - Sockets in plate: Y ∈ [−plateHy, −plateHy + socketDepth] (upward)
//   Bosses and sockets overlap → correct press-fit alignment.
//
// ─────────────────────────────────────────────────────────────────────────────

import type { Vec3 } from '@/types'
import type { CaseSettings, CaseCutoutSpec, WallSide } from '@/types/models'
import type { SdfFn } from './types'
import {
  sdfBox, sdfRoundedBox, sdfCylinder,
  sdfCylinderX, sdfCylinderZ,
} from './primitives'
import { opSubtract, opSubtractAll, opUnion, opUnionAll } from './operations'
import { tfTranslate } from './transforms'

// ─────────────────────────────────────────────────────────────────────────────
// CaseBounds — layout footprint passed in from scene builder
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Tight bounding information for the key layout.
 * Derived from key positions; passed into case functions so they remain
 * independent of the layout computation code.
 */
export interface CaseBounds {
  /** Layout centre X in world mm */
  cx:       number
  /** Layout centre Z in world mm */
  cz:       number
  /** Half-width of key area along X (excluding case walls) */
  hx:       number
  /** Half-depth of key area along Z (excluding case walls) */
  hz:       number
  /**
   * Half-thickness of the key plate along Y.
   * The plate always occupies Y ∈ [−plateHy, +plateHy].
   */
  plateHy:  number
}

// ─────────────────────────────────────────────────────────────────────────────
// Internal helpers
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Four corner pin positions for alignment bosses / sockets.
 *
 * Pins are placed in the WALL MATERIAL at the four corner pads, centred
 * in the wall thickness so they are fully enclosed in solid material.
 *
 *   cx ± (hx + wallThickness − pinRadius − 0.5)
 *   cz ± (hz + wallThickness − pinRadius − 0.5)
 *
 * The 0.5 mm keeps the pin 0.5 mm inside the outer edge of the wall.
 * Requires  wallThickness ≥ 2 × pinRadius + 1  (enforced by UI constraints).
 */
function cornerPinPositions(bounds: CaseBounds, settings: CaseSettings, yBase: number): Vec3[] {
  const { wallThickness, pinRadius } = settings
  const { cx, cz, hx, hz } = bounds
  const d = wallThickness - pinRadius - 0.5   // distance from inner cavity edge inward
  return [
    { x: cx - hx - d, y: yBase, z: cz - hz - d },
    { x: cx + hx + d, y: yBase, z: cz - hz - d },
    { x: cx - hx - d, y: yBase, z: cz + hz + d },
    { x: cx + hx + d, y: yBase, z: cz + hz + d },
  ]
}

// ─────────────────────────────────────────────────────────────────────────────
// Wall cutouts — USB-C slot and TRRS circular hole
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Subtraction SDF for a single port cutout through a case wall.
 *
 * USB-C : 9 mm wide × 3.5 mm tall rectangular slot
 * TRRS  : 6 mm diameter circular hole
 *
 * The cutter extends ±2 mm past both faces so opSubtract always cleanly
 * removes material regardless of wall thickness.
 */
export function buildCaseCutout(
  spec:     CaseCutoutSpec,
  bounds:   CaseBounds,
  settings: CaseSettings,
): SdfFn {
  const { cx, cz, hx, hz } = bounds
  const { wallThickness, shellHeight, lidSeparationY, floorThickness } = settings

  const shellBottom = lidSeparationY - shellHeight
  const cutY = shellBottom + floorThickness + spec.riseFromFloorMm

  const throughD = wallThickness + 4   // overshoot by 2 mm each side

  if (spec.kind === 'usb-c') {
    // 9 mm wide × 3.5 mm tall rectangular slot
    const hw = 4.5    // half-width
    const hh = 1.75   // half-height
    return wallCutter(spec.side, cx, cz, hx, hz, spec.offsetMm, cutY,
      (hd) => sdfBox({ x: hw, y: hh, z: hd }),   // front/back (Z-through)
      (hd) => sdfBox({ x: hd, y: hh, z: hw }),   // left/right (X-through)
      throughD,
    )
  }

  // 'trrs' — 6 mm diameter circular hole
  const r = 3.0
  return wallCutter(spec.side, cx, cz, hx, hz, spec.offsetMm, cutY,
    (hd) => sdfCylinderZ(r, hd),   // front/back — Z-axis cylinder
    (hd) => sdfCylinderX(r, hd),   // left/right — X-axis cylinder
    throughD,
  )
}

function wallCutter(
  side:     WallSide,
  cx:       number,
  cz:       number,
  hx:       number,
  hz:       number,
  offsetMm: number,
  cutY:     number,
  makeFB:   (halfD: number) => SdfFn,
  makeLR:   (halfD: number) => SdfFn,
  throughD: number,
): SdfFn {
  const hd = throughD / 2
  switch (side) {
    case 'front':
      return tfTranslate({ x: cx + offsetMm, y: cutY, z: cz - hz - hd + 2 }, makeFB(hd))
    case 'back':
      return tfTranslate({ x: cx + offsetMm, y: cutY, z: cz + hz + hd - 2 }, makeFB(hd))
    case 'left':
      return tfTranslate({ x: cx - hx - hd + 2, y: cutY, z: cz + offsetMm }, makeLR(hd))
    case 'right':
      return tfTranslate({ x: cx + hx + hd - 2, y: cutY, z: cz + offsetMm }, makeLR(hd))
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// Bottom shell — open-top U-tray + rim bosses + optional standoffs
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Build the bottom-shell SDF — a closed, watertight open-top tray.
 *
 * Wall-thickness via SDF offset:
 *   outerBody  = sdfRoundedBox(hx + wt, hy, hz + wt)        ← full exterior
 *   innerCavity= sdfBox      (hx,      hy, hz)  (extended 1mm above rim → open top)
 *   tray       = opSubtract(outerBody, innerCavity)
 *
 * This is equivalent to "sdfOffset(innerSurface, wallThickness)" which is the
 * canonical SDF shell construction: f_outer(p) = f_inner(p) − wallThickness.
 *
 * Alignment bosses on the rim:
 *   Short cylinders at the four wall corners, rising upward from lidSeparationY.
 *   They insert into matching sockets in the top plate for press-fit alignment.
 */
export function buildBottomShell(
  bounds:   CaseBounds,
  settings: CaseSettings,
): SdfFn {
  const { cx, cz, hx, hz } = bounds
  const {
    wallThickness, floorThickness, shellHeight, cornerRadius,
    lidSeparationY, pinRadius, pinHeight,
    includeControllerCavity, cutouts,
  } = settings

  // ── Coordinate setup ──────────────────────────────────────────────────────
  const shellBottom = lidSeparationY - shellHeight
  const shellTop    = lidSeparationY   // open face = lid split line

  // Outer rounded box extents (full exterior)
  const outerHx = hx + wallThickness
  const outerHz = hz + wallThickness
  const outerHy = shellHeight / 2
  const outerCy = (shellBottom + shellTop) / 2

  // Inner cavity (hollows out the shell, opens the top)
  //   cavityTop extends 1 mm above shellTop so the top face is fully open.
  const cavityBottom = shellBottom + floorThickness
  const cavityTop    = shellTop + 1
  const innerHy      = (cavityTop - cavityBottom) / 2
  const innerCy      = (cavityBottom + cavityTop) / 2

  // ── Shell body ────────────────────────────────────────────────────────────
  const outerBody = tfTranslate(
    { x: cx, y: outerCy, z: cz },
    sdfRoundedBox({ x: outerHx, y: outerHy, z: outerHz }, cornerRadius),
  )
  const innerCavity = tfTranslate(
    { x: cx, y: innerCy, z: cz },
    sdfBox({ x: hx, y: innerHy, z: hz }),
  )
  let shell: SdfFn = opSubtract(outerBody, innerCavity)

  // ── Alignment-pin bosses on the top rim ───────────────────────────────────
  // Bosses rise from Y = lidSeparationY upward by pinHeight.
  // They are UNIONED with the shell body (they sit above the rim, not inside it).
  const bossCy = shellTop + pinHeight / 2    // centre of boss cylinder
  const bosses = cornerPinPositions(bounds, settings, bossCy).map((pos) =>
    tfTranslate(pos, sdfCylinder(pinRadius, pinHeight / 2)),
  )
  shell = opUnionAll([shell, ...bosses])

  // ── Controller standoffs (optional) ──────────────────────────────────────
  if (includeControllerCavity) {
    const soR  = 2.5    // M2 outer boss radius
    const soH  = 4.0    // standoff height above floor
    const soHy = soH / 2
    const soCy = shellBottom + floorThickness + soHy

    const soPositions: Vec3[] = [
      { x: cx - hx * 0.40, y: soCy, z: cz - hz * 0.30 },
      { x: cx + hx * 0.40, y: soCy, z: cz - hz * 0.30 },
      { x: cx - hx * 0.40, y: soCy, z: cz + hz * 0.30 },
      { x: cx + hx * 0.40, y: soCy, z: cz + hz * 0.30 },
    ]
    const standoffs = soPositions.map((p) => tfTranslate(p, sdfCylinder(soR, soHy)))
    shell = opUnionAll([shell, ...standoffs])

    // M2 screw channels (1 mm radius) through each standoff
    const screwR  = 1.0
    const screwHy = soHy + 1
    const screws  = soPositions.map((p) =>
      tfTranslate({ x: p.x, y: p.y, z: p.z }, sdfCylinder(screwR, screwHy)),
    )
    shell = opSubtractAll(shell, screws)

    // PCB component clearance pocket above the floor
    const pktHx = hx * 0.50
    const pktHz = hz * 0.40
    const pktHy = soH * 0.40
    const pktCy = shellBottom + floorThickness + pktHy
    const pocket = tfTranslate({ x: cx, y: pktCy, z: cz }, sdfBox({ x: pktHx, y: pktHy, z: pktHz }))
    shell = opSubtract(shell, pocket)
  }

  // ── Wall cutouts (USB-C, TRRS) ────────────────────────────────────────────
  if (cutouts.length > 0) {
    const cutters = cutouts.map((spec) => buildCaseCutout(spec, bounds, settings))
    shell = opSubtractAll(shell, cutters)
  }

  return shell
}

// ─────────────────────────────────────────────────────────────────────────────
// Top shell — key plate + seating lip + alignment-pin sockets
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Build the top-shell SDF — the key plate plus seating geometry.
 *
 * The top shell is a watertight solid consisting of:
 *
 *   1. keyfield   — the slab with switch socket cutouts (passed in).
 *      Always centred at Y = 0, occupying Y ∈ [−plateHy, +plateHy].
 *
 *   2. Seating lip — a thin rectangular ring descending below the plate's
 *      bottom face (Y = −plateHy) into the shell opening.
 *      Outer XZ ≈ inner cavity XZ − 0.25 mm clearance (fits inside shell).
 *      Inner XZ  ≈ outer − 0.6 × wallThickness (open interior for hollow ring).
 *      This provides lateral alignment and increases the seating contact area.
 *
 *   3. Alignment-pin sockets — four blind holes in the plate's bottom face
 *      (Y = −plateHy) extending upward into the plate body by socketDepth.
 *      They receive the corresponding boss cylinders from the bottom shell.
 */
export function buildTopShell(
  keyfield: SdfFn,
  bounds:   CaseBounds,
  settings: CaseSettings,
): SdfFn {
  const { cx, cz, hx, hz, plateHy } = bounds
  const { wallThickness, cornerRadius, pinRadius, pinHeight } = settings

  // Plate bottom is always at Y = −plateHy (plate centred at Y=0).
  const plateBottom = -plateHy

  // ── Seating lip ───────────────────────────────────────────────────────────
  // Hangs below the plate bottom face and fits inside the bottom shell opening.
  const gap     = 0.25                          // diametral clearance vs shell interior
  const lipWall = wallThickness * 0.55
  const lipH    = Math.min(5, settings.shellHeight * 0.3)
  const lipHy   = lipH / 2
  const lipCy   = plateBottom - lipHy           // centre: just below plate bottom

  const lipOuterHx = hx - gap
  const lipOuterHz = hz - gap
  const lipInnerHx = lipOuterHx - lipWall
  const lipInnerHz = lipOuterHz - lipWall

  const lipOuter = tfTranslate(
    { x: cx, y: lipCy, z: cz },
    sdfRoundedBox({ x: lipOuterHx, y: lipHy, z: lipOuterHz }, cornerRadius * 0.4),
  )
  const lipInner = tfTranslate(
    { x: cx, y: lipCy, z: cz },
    sdfBox({ x: lipInnerHx, y: lipHy + 1, z: lipInnerHz }),  // +1 opens the interior
  )
  const lip: SdfFn = opSubtract(lipOuter, lipInner)

  // ── Assembly so far ───────────────────────────────────────────────────────
  let topShell: SdfFn = opUnion(keyfield, lip)

  // ── Alignment-pin sockets (blind holes from plate bottom going up) ─────────
  // Sockets receive the rim bosses from the bottom shell.
  // Boss height = pinHeight → socket depth = pinHeight + 0.5 (slight overrun)
  const socketDepth = pinHeight + 0.5
  const socketHy    = socketDepth / 2
  const socketCy    = plateBottom + socketHy    // centre: half-depth above plate bottom

  const sockets = cornerPinPositions(bounds, settings, socketCy).map((pos) =>
    tfTranslate(pos, sdfCylinder(pinRadius + 0.15, socketHy)),  // +0.15 clearance
  )
  topShell = opSubtractAll(topShell, sockets)

  return topShell
}
