export const SPOTS: [number, number, number][] = [
  [330, 190, 17],
  [352, 164, 9],
  [306, 214, 8],
  [214, 122, 13],
  [196, 146, 7],
  [150, 208, 10],
]
const SHAPE = 'M30 262C60 110 210 28 486 40C470 214 330 330 150 292C104 284 66 276 30 262Z'

/** Illustrated leaf with a soft heatmap. `id` keeps gradient names unique on the page. */
export function Leaf({ heat, id }: { heat: { x: number; y: number; r: number }; id: string }) {
  return (
    <>
      <defs>
        <clipPath id={`${id}-clip`}>
          <path d={SHAPE} />
        </clipPath>
        <radialGradient id={`${id}-heat`}>
          <stop offset="0" stopColor="#9d1c10" stopOpacity=".95" />
          <stop offset=".32" stopColor="#d8452b" stopOpacity=".85" />
          <stop offset=".62" stopColor="#d3a096" stopOpacity=".7" />
          <stop offset="1" stopColor="#8f9a72" stopOpacity="0" />
        </radialGradient>
      </defs>
      <path d="M30 262L4 280" stroke="#1c6b57" strokeWidth="7" strokeLinecap="round" />
      <path d={SHAPE} fill="#8fd3b6" />
      <g clipPath={`url(#${id}-clip)`}>
        <path d="M30 262C160 214 320 150 486 40C470 214 330 330 150 292z" fill="#7cc6a7" />
        <g fill="none" stroke="#1c6b57" strokeWidth="2.5" opacity=".65">
          <path d="M30 262C170 210 330 140 486 40" strokeWidth="4.5" />
          <path d="M118 228C130 180 150 140 190 96M190 197C200 150 226 104 274 62M264 162C276 126 306 84 356 46M342 118C356 92 380 66 420 42" />
          <path d="M118 228C160 250 190 270 214 300M190 197C240 220 280 246 312 280M264 162C314 180 356 200 394 226M342 118C382 128 420 140 456 150" />
        </g>
        {SPOTS.map(([x, y, r]) => (
          <g key={`${x}`}>
            <circle cx={x} cy={y} r={r * 1.5} fill="#f3e08c" />
            <circle cx={x} cy={y} r={r} fill="#a8642f" />
          </g>
        ))}
        <circle cx={heat.x} cy={heat.y} r={heat.r} fill={`url(#${id}-heat)`} />
      </g>
    </>
  )
}
