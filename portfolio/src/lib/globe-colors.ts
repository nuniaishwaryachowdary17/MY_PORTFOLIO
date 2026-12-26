import type { V3 } from './globe-math'

/** One bright color per leg of the journey, in the order of `journey.stops`. */
export const ROUTES = ['#ff4b2b', '#ffc400', '#e0218a']
export const PIN = '#ff4b2b'
export const OCEAN = { light: '#4cc3f2', deep: '#0b5fae' }

const ICE: V3 = [0.95, 0.98, 1]
const SAND: V3 = [0.93, 0.74, 0.4]
const JUNGLE: V3 = [0.08, 0.55, 0.25]
const GRASS: V3 = [0.4, 0.73, 0.28]
const PINE: V3 = [0.12, 0.45, 0.34]

/** Rough dry regions: south, north, west, east. */
const DESERTS = [
  [14, 33, -17, 58],
  [36, 48, 52, 110],
  [24, 30, 58, 73],
  [-31, -18, 118, 145],
  [25, 40, -118, -102],
  [-30, -18, 13, 25],
  [-50, -22, -74, -66],
]

/** Land color for a point on the globe: ice, desert, rainforest, grassland or northern forest. */
export function landColor([x, y, z]: V3, i: number): V3 {
  const lat = (Math.asin(y) * 180) / Math.PI
  const lon = (Math.atan2(x, z) * 180) / Math.PI
  // A little variation softens the borders between regions.
  const n = (Math.sin(i * 12.9898) * 43758.5453) % 1
  const a = lat + n * 2.5
  const ice = a > 70 || a < -62 || (a > 60 && lon > -58 && lon < -18)
  const dry = DESERTS.some(([s, t, w, e]) => a > s && a < t && lon + n * 3 > w && lon + n * 3 < e)
  const c = ice ? ICE : dry ? SAND : Math.abs(a) < 14 ? JUNGLE : a > 50 ? PINE : GRASS
  const k = 1 + n * 0.07
  return c.map((v) => Math.min(1, v * k)) as V3
}
