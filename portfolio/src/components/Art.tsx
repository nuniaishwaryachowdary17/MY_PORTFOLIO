import type { ReactNode } from 'react'
import type { ProjectId } from '../content'
import { seeded } from '../lib/util'
import { Item, items } from '../demos/items'

const INK = '#141414'
const COAL = '#2f3536'
const OCHRE = '#8f9a72'
const AMBER = '#55633f'
const SAND = '#c9cdbb'
const CREAM = '#eceeea'
const RUST = '#b4665c'
const WINE = '#36434a'
const MOSS = '#3f4c38'

function Sewage() {
  const r = seeded(21)
  const cells: ReactNode[] = []
  for (let y = 0; y < 520; y += 40)
    for (let x = 0; x < 600; x += 40) {
      const on = x >= 160 && x < 320
      if (on && y > 440) continue
      cells.push(<rect key={`${x}-${y}`} x={x} y={y} width="40.5" height="40.5" shapeRendering="crispEdges" fill={on ? (x === 200 ? '#6b7472' : INK) : [SAND, OCHRE, AMBER, CREAM][Math.floor(r() * 4)]} opacity={on ? 0.7 + r() * 0.3 : 0.45 + r() * 0.5} />)
    }
  return (
    <>
      <rect width="600" height="800" fill={OCHRE} />
      {cells}
      <path d="M0 800V700Q150 660 300 700T600 690V800z" fill={MOSS} />
      <path d="M240 440V510Q240 620 350 620H640" fill="none" stroke={INK} strokeWidth="160" />
      <path d="M222 440V520Q222 602 350 602H640" fill="none" stroke="#6b7472" strokeWidth="58" />
      <path d="M212 452V520Q212 584 330 584H640" fill="none" stroke="#fff" strokeWidth="9" opacity=".85" />
      <path d="M138 436h204v46H138z" fill={CREAM} />
      <path d="M352 540l22 34-26 22 34 36-20 24 24 44" fill="none" stroke={RUST} strokeWidth="10" strokeLinejoin="round" strokeLinecap="round" />
      <circle cx="366" cy="620" r="92" fill="none" stroke="#fff" strokeWidth="12" />
      <path d="M300 685l-66 66" stroke="#fff" strokeWidth="22" strokeLinecap="round" />
    </>
  )
}
function Federated() {
  return (
    <>
      <rect width="600" height="800" fill={INK} />
      {[380, 330, 250, 170].map((q, i) => (
        <circle key={q} cx="300" cy="420" r={q} fill="none" stroke={OCHRE} strokeWidth="2" opacity={0.2 + i * 0.15} />
      ))}
      {Array.from({ length: 10 }, (_, i) => {
        const a = (i / 10) * Math.PI * 2 - Math.PI / 2 + 0.16
        const x = +(300 + Math.cos(a) * 250).toFixed(1)
        const y = +(420 + Math.sin(a) * 290).toFixed(1)
        const bad = i === 1 || i === 6
        return (
          <g key={i}>
            <path d={`M300 420L${x} ${y}`} stroke={bad ? RUST : SAND} strokeWidth="5" strokeDasharray={bad ? '4 16' : undefined} strokeLinecap="round" />
            {bad ? <rect x={x - 44} y={y - 44} width="88" height="88" fill={RUST} transform={`rotate(45 ${x} ${y})`} /> : <circle cx={x} cy={y} r="47" fill={i % 3 ? OCHRE : CREAM} />}
          </g>
        )
      })}
      <circle cx="300" cy="420" r="96" fill="#fff" />
    </>
  )
}
function Citrus() {
  return (
    <>
      <rect width="600" height="800" fill={MOSS} />
      <circle cx="330" cy="470" r="330" fill="#b98f45" />
      <circle cx="330" cy="470" r="302" fill="#f3efdf" />
      {Array.from({ length: 10 }, (_, i) => (
        <path key={i} d="M330 450C296 380 262 290 246 222C300 178 360 178 414 222C398 290 364 380 330 450Z" fill={i % 2 ? '#cda75a' : '#d9bd7c'} transform={`rotate(${i * 36 + 10} 330 470)`} />
      ))}
      <defs>
        <radialGradient id="citrus-heat">
          <stop offset="0" stopColor="#7c2f2a" stopOpacity=".96" />
          <stop offset=".45" stopColor="#b4665c" stopOpacity=".8" />
          <stop offset="1" stopColor="#cda75a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="196" cy="380" r="150" fill="url(#citrus-heat)" />
      <path d="M430 152C430 80 500 40 590 50C590 126 520 170 430 152Z" fill="#2c4a35" />
      <path d="M430 152C480 120 530 90 590 50" stroke="#9fbf95" strokeWidth="5" fill="none" />
    </>
  )
}
function Waste() {
  const spots = [
    [150, 172, 3.7, -16],
    [430, 150, 3.7, 14],
    [300, 350, 3.6, -8],
    [490, 420, 3.6, 18],
    [120, 480, 3.8, 10],
    [330, 620, 3.9, -20],
  ]
  return (
    <>
      <rect width="600" height="800" fill={CREAM} />
      <circle cx="470" cy="600" r="260" fill={MOSS} />
      <circle cx="80" cy="280" r="200" fill={OCHRE} />
      {spots.map(([x, y, s, t], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${t}) scale(${s})`}>
          <Item bin={items[i].bin} />
        </g>
      ))}
    </>
  )
}
/** A sunset that gains resolution from left to right. */
function Streaming() {
  const blocks: ReactNode[] = []
  for (const [x0, x1, s] of [[0, 200, 100], [200, 320, 40], [320, 440, 20]])
    for (let x = x0; x < x1; x += s)
      for (let y = 0; y < 800; y += s) {
        const my = y + s / 2
        const sun = Math.hypot(x + s / 2 - 300, my - 430) < 215
        const sea = my > 500
        const sky = [COAL, '#48555b', '#6d7a7f', RUST, '#b9bcb4'][Math.min(4, Math.floor(my / 110))]
        blocks.push(<rect key={`${x}-${y}`} x={x} y={y} width={s + 0.5} height={s + 0.5} shapeRendering="crispEdges" fill={sun ? (sea ? RUST : SAND) : sea ? (Math.floor(my / s) % 2 ? '#232a26' : COAL) : sky} />)
      }
  return (
    <>
      {blocks}
      <path d="M440 0h160v110H440z" fill={COAL} />
      <path d="M440 110h160v110H440z" fill="#48555b" />
      <path d="M440 220h160v110H440z" fill="#6d7a7f" />
      <path d="M440 330h160v110H440z" fill={RUST} />
      <path d="M440 440h160v60H440z" fill="#b9bcb4" />
      <path d="M440 266a215 215 0 0 1 64 234H440z" fill={SAND} />
      <path d="M440 500h160v300H440z" fill="#232a26" />
      {[530, 570, 610, 650, 690, 730].map((y, i) => (
        <path key={y} d={`M440 ${y}q40 ${i % 2 ? 14 : -14} 80 0t80 0`} stroke={i < 3 ? OCHRE : '#6b7472'} strokeWidth="5" fill="none" />
      ))}
    </>
  )
}
function Hate() {
  return (
    <>
      <rect width="600" height="800" fill={WINE} />
      <path d="M-30 90H440V380H210L120 480V380H-30z" fill={CREAM} />
      <path d="M200 420H640V690H540V790L440 690H200z" fill={OCHRE} />
      <g fill={INK}>
        <rect x="40" y="150" width="320" height="30" />
        <rect x="40" y="214" width="220" height="30" />
        <rect x="40" y="278" width="280" height="30" />
      </g>
      {Array.from({ length: 45 }, (_, i) => (
        <circle key={i} cx={240 + (i % 9) * 40} cy={468 + Math.floor(i / 9) * 42} r={+(4 + 12 * Math.abs(Math.sin(i * 1.7 + 0.6))).toFixed(1)} fill={i % 5 === 2 ? RUST : INK} />
      ))}
    </>
  )
}

const drawings: [ProjectId, () => ReactNode][] = [
  ['sewage', Sewage],
  ['federated', Federated],
  ['citrus', Citrus],
  ['waste', Waste],
  ['streaming', Streaming],
  ['hate-speech', Hate],
]

/** Every drawing, once. The page reuses them with <use>, which keeps it light. */
export function ArtLibrary() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true">
      <defs>
        {drawings.map(([id, Draw]) => (
          <g key={id} id={`art-${id}`}>
            <Draw />
          </g>
        ))}
      </defs>
    </svg>
  )
}

/** One project's artwork. `crop` is an SVG viewBox, so one drawing can fill a whole wall of pictures. */
export function Art({ id, crop = '0 0 600 800' }: { id: ProjectId; crop?: string }) {
  return (
    <svg viewBox={crop} preserveAspectRatio="xMidYMid slice" className="size-full" aria-hidden="true">
      <use href={`#art-${id}`} />
    </svg>
  )
}
