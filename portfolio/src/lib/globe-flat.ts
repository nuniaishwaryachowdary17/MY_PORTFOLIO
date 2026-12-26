import { arc, EXTENT, landPoints, SPILL, project, toXYZ } from './globe-math'
import { journey, places } from '../content'
import { landColor, OCEAN, PIN, ROUTES } from './globe-colors'
import type { Globe } from '../three/globe'

/** The same globe drawn with 2D canvas. Used for reduced motion and when WebGL is missing. */
export function createFlatGlobe(canvas: HTMLCanvasElement): Globe {
  const g = canvas.getContext('2d')!
  const land = landPoints()
  const tint = land.map((p, i) => `rgb(${landColor(p, i).map((v) => Math.round(v * 255)).join()})`)
  const arcs = journey.stops.map((s) =>
    arc(toXYZ(places[s.from].lat, places[s.from].lon), toXYZ(places[s.to].lat, places[s.to].lon), 90),
  )
  let size = 0
  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    size = canvas.parentElement!.clientWidth * SPILL
    canvas.width = canvas.height = size * dpr
    g.setTransform(dpr, 0, 0, dpr, 0, 0)
  }
  resize()
  return {
    resize,
    render(v, drawn) {
      const R = (size / 2 / EXTENT / SPILL) * v.zoom
      const at = (x: number, y: number): [number, number] => [size / 2 + x * R, size / 2 - y * R]
      g.clearRect(0, 0, size, size)
      const sea = g.createRadialGradient(size / 2 - R * 0.35, size / 2 - R * 0.45, R * 0.1, size / 2, size / 2, R)
      sea.addColorStop(0, OCEAN.light)
      sea.addColorStop(1, OCEAN.deep)
      g.fillStyle = sea
      g.beginPath()
      g.arc(size / 2, size / 2, R, 0, Math.PI * 2)
      g.fill()
      const r = 2 * Math.sqrt(v.zoom)
      for (let i = 0; i < land.length; i++) {
        const [x, y, z] = project(land[i], v)
        if (z < 0.02) continue
        g.fillStyle = tint[i]
        const [px, py] = at(x, y)
        g.beginPath()
        g.arc(px, py, r, 0, Math.PI * 2)
        g.fill()
      }
      g.lineWidth = 3
      g.lineCap = 'round'
      arcs.forEach((pts, i) => {
        g.strokeStyle = ROUTES[i % ROUTES.length]
        g.beginPath()
        let pen = false
        pts.slice(0, Math.floor(pts.length * (drawn[i] ?? 0))).forEach((p) => {
          const [x, y, z] = project(p, v)
          const hidden = z < 0 && x * x + y * y < 1
          const [px, py] = at(x, y)
          if (hidden) pen = false
          else if (pen) g.lineTo(px, py)
          else {
            g.moveTo(px, py)
            pen = true
          }
        })
        g.stroke()
      })
      g.fillStyle = PIN
      for (const p of Object.values(places)) {
        const [x, y, z] = project(toXYZ(p.lat, p.lon), v)
        if (z < 0) continue
        g.beginPath()
        g.arc(...at(x, y), 5, 0, Math.PI * 2)
        g.fill()
      }
    },
    dispose() {},
  }
}
