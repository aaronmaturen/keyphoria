import type { Vec3 } from '@/types'

/**
 * A Signed Distance Function.
 * f(p) < 0  → p is inside the surface
 * f(p) = 0  → p is on the surface
 * f(p) > 0  → p is outside the surface
 *
 * All SDF composition (transforms, booleans) preserves this contract.
 * No Three.js. No UI. Pure math.
 */
export type SdfFn = (p: Vec3) => number
