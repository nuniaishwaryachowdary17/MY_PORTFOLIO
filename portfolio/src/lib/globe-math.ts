import { LAND_MASK, LAND_POINTS } from './landmask'

export type V3 = [number, number, number]
export type View = { lat: number; lon: number; zoom: number }
/** Half the width of the stage, in globe radii, and how far the canvas spills past it for tall arcs. */
export const EXTENT = 1.12
export const SPILL = 1.3
const RAD = Math.PI / 180

/** Longitude 0 faces the viewer, north is up. */
export function toXYZ(lat: number, lon: number, r = 1): V3 {
  const a = lat * RAD
  const o = lon * RAD
  return [r * Math.cos(a) * Math.sin(o), r * Math.sin(a), r * Math.cos(a) * Math.cos(o)]
}

export function landPoints(): V3[] {
  const bits = Uint8Array.from(atob(LAND_MASK), (c) => c.charCodeAt(0))
  const golden = Math.PI * (3 - Math.sqrt(5))
  const out: V3[] = []
  for (let i = 0; i < LAND_POINTS; i++) {
    if (!(bits[i >> 3] & (1 << (i & 7)))) continue
    const lat = Math.asin(1 - (2 * (i + 0.5)) / LAND_POINTS) / RAD
    out.push(toXYZ(lat, (i * golden) / RAD))
  }
  return out
}

/** Great-circle arc that lifts off the surface in proportion to its length. */
export function arc(a: V3, b: V3, steps: number): V3[] {
  const dot = Math.min(1, Math.max(-1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]))
  const w = Math.acos(dot)
  const lift = 0.02 + w * 0.13
  return Array.from({ length: steps + 1 }, (_, i) => {
    const t = i / steps
    const p = Math.sin((1 - t) * w) / Math.sin(w)
    const q = Math.sin(t * w) / Math.sin(w)
    const r = 1.004 + lift * Math.sin(Math.PI * t)
    return [0, 1, 2].map((k) => (a[k] * p + b[k] * q) * r) as V3
  })
}

/** Rotates a point into view space: x right, y up, z toward the viewer. */
export function project([x, y, z]: V3, v: View): V3 {
  const o = -v.lon * RAD
  const a = v.lat * RAD
  const x1 = x * Math.cos(o) + z * Math.sin(o)
  const z1 = -x * Math.sin(o) + z * Math.cos(o)
  return [x1, y * Math.cos(a) - z1 * Math.sin(a), y * Math.sin(a) + z1 * Math.cos(a)]
}
