import {
  BufferAttribute,
  BufferGeometry,
  CatmullRomCurve3,
  Group,
  Mesh,
  MeshBasicMaterial,
  OrthographicCamera,
  Points,
  ShaderMaterial,
  Scene,
  SphereGeometry,
  TubeGeometry,
  Vector3,
  WebGLRenderer,
} from 'three'
import { arc, EXTENT, landPoints, SPILL, toXYZ, type View } from '../lib/globe-math'
import { journey, places } from '../content'
import { landColor, PIN, ROUTES } from '../lib/globe-colors'
import { beadLight } from './beads'

const SEGMENTS = 90
const RADIAL = 6

export type Globe = {
  /** `arcs` holds how much of each arc is drawn, 0 to 1. */
  render: (view: View, arcs: number[]) => void
  resize: () => void
  dispose: () => void
}

export function createGlobe(canvas: HTMLCanvasElement): Globe {
  const phone = window.innerWidth < 768
  const dpr = Math.min(window.devicePixelRatio || 1, phone ? 1.5 : 2)
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' })
  renderer.setPixelRatio(dpr)
  const scene = new Scene()
  const camera = new OrthographicCamera(-EXTENT * SPILL, EXTENT * SPILL, EXTENT * SPILL, -EXTENT * SPILL, 0.1, 10)
  camera.position.z = 4
  const tilt = new Group()
  const spin = new Group()
  tilt.add(spin)
  scene.add(tilt)

  // Blue ocean with soft studio light. It hides the land on the far side.
  const ocean = new ShaderMaterial({
    vertexShader: `varying vec3 vN; void main(){ vN = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
    fragmentShader: `varying vec3 vN; void main(){
      vec3 n = normalize(vN);
      float light = .5 + .5 * dot(n, normalize(vec3(-.5, .7, .6)));
      vec3 c = mix(vec3(.03, .33, .66), vec3(.27, .75, .95), smoothstep(.15, .95, light));
      c = mix(c, vec3(.72, .92, 1.), pow(1. - max(n.z, 0.), 3.5) * .75);
      c += pow(max(dot(n, normalize(vec3(-.3, .45, 1.))), 0.), 60.) * .25;
      gl_FragColor = vec4(c, 1.); }`,
  })
  spin.add(new Mesh(new SphereGeometry(0.985, 64, 48), ocean))

  const land = new BufferGeometry()
  const points = landPoints()
  land.setAttribute('position', new BufferAttribute(new Float32Array(points.flat()), 3))
  land.setAttribute('tint', new BufferAttribute(new Float32Array(points.flatMap(landColor)), 3))
  const landMat = new ShaderMaterial({
    transparent: true,
    uniforms: { uSize: { value: 8 } },
    vertexShader: `uniform float uSize; attribute vec3 tint; varying float vSide; varying vec3 vTint;
      void main(){
        vec4 p = modelMatrix * vec4(position, 1.);
        vSide = p.z; vTint = tint;
        gl_Position = projectionMatrix * viewMatrix * p;
        gl_PointSize = uSize * (.62 + .38 * clamp(p.z * 1.6, 0., 1.));
      }`,
    fragmentShader: `varying float vSide; varying vec3 vTint; ${beadLight}
      void main(){
        float a;
        vec3 c = beadLight(vTint * 1.08, gl_PointCoord, 1., a);
        gl_FragColor = vec4(c, a * smoothstep(-.02, .1, vSide));
      }`,
  })
  spin.add(new Points(land, landMat))

  const routes = journey.stops.map((_, i) => new MeshBasicMaterial({ color: ROUTES[i % ROUTES.length] }))
  const pinMat = new MeshBasicMaterial({ color: PIN })
  const tubes = journey.stops.map((s, i) => {
    const a = places[s.from]
    const b = places[s.to]
    const pts = arc(toXYZ(a.lat, a.lon), toXYZ(b.lat, b.lon), 48).map((p) => new Vector3(...p))
    const short = pts[0].distanceTo(pts[48]) < 0.3
    const mesh = new Mesh(new TubeGeometry(new CatmullRomCurve3(pts), SEGMENTS, short ? 0.005 : 0.0105, RADIAL), routes[i])
    spin.add(mesh)
    return mesh
  })
  // A small ball travels along each arc while it draws.
  const runner = new Mesh(new SphereGeometry(0.034, 24, 16), new MeshBasicMaterial({ color: '#ffffff' }))
  spin.add(runner)
  const curves = tubes.map((t) => t.geometry.parameters.path)
  const pins = Object.values(places).map((p) => {
    const m = new Mesh(new SphereGeometry(0.024, 16, 12), pinMat)
    m.position.set(...toXYZ(p.lat, p.lon, 1.004))
    spin.add(m)
    return m
  })

  function resize() {
    const r = canvas.parentElement!.getBoundingClientRect()
    renderer.setSize(r.width * SPILL, r.height * SPILL, false)
  }
  resize()

  return {
    resize,
    render(v, arcs) {
      spin.rotation.y = (-v.lon * Math.PI) / 180
      tilt.rotation.x = (v.lat * Math.PI) / 180
      camera.zoom = v.zoom
      camera.updateProjectionMatrix()
      landMat.uniforms.uSize.value = (canvas.height / (2 * EXTENT * SPILL)) * 0.036 * Math.pow(v.zoom, 0.85)
      pins.forEach((p) => p.scale.setScalar(1 / Math.pow(v.zoom, 0.8)))
      tubes.forEach((t, i) => t.geometry.setDrawRange(0, Math.floor(SEGMENTS * (arcs[i] ?? 0)) * RADIAL * 6))
      const moving = arcs.findIndex((a) => a > 0.01 && a < 0.995)
      runner.visible = moving >= 0
      if (runner.visible) {
        runner.position.copy(curves[moving].getPointAt(arcs[moving]))
        runner.scale.setScalar(1 / v.zoom)
      }
      renderer.render(scene, camera)
    },
    dispose() {
      scene.traverse((o) => {
        if (o instanceof Mesh || o instanceof Points) o.geometry.dispose()
      })
      routes.forEach((m) => m.dispose())
      pinMat.dispose()
      ;(runner.material as MeshBasicMaterial).dispose()
      ocean.dispose()
      landMat.dispose()
      renderer.dispose()
    },
  }
}
