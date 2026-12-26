export type Bin = 'Box' | 'Jar' | 'Can' | 'Page' | 'Bottle' | 'Scrap'
export const items: { bin: Bin }[] = [
  { bin: 'Box' },
  { bin: 'Jar' },
  { bin: 'Can' },
  { bin: 'Page' },
  { bin: 'Bottle' },
  { bin: 'Scrap' },
]

/** Small drawings centered on 0,0. */
export function Item({ bin }: { bin: Bin }) {
  const line = { stroke: '#141414', strokeWidth: 2.5, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const }
  switch (bin) {
    case 'Box':
      return (
        <g {...line} fill="#d3a096">
          <path d="M-24-10L0-20 24-10V16L0 26-24 16z" />
          <path d="M-24-10L0 0 24-10M0 0V26" fill="none" />
        </g>
      )
    case 'Jar':
      return (
        <g {...line} fill="#eceeea">
          <rect x="-17" y="-14" width="34" height="38" rx="7" />
          <rect x="-13" y="-24" width="26" height="10" fill="#8a3f37" />
        </g>
      )
    case 'Can':
      return (
        <g {...line} fill="#ffffff">
          <path d="M-15-17V18c0 7 30 7 30 0V-17" />
          <ellipse cy="-17" rx="15" ry="5.5" fill="#d6d6d6" />
          <path d="M-15-3c0 6 30 6 30 0V8c0 6-30 6-30 0z" fill="#c07a70" />
        </g>
      )
    case 'Page':
      return (
        <g {...line} fill="#ffffff">
          <path d="M-18-24H8L18-14V24H-18z" />
          <path d="M-10-6H10M-10 3H10M-10 12H3" fill="none" />
        </g>
      )
    case 'Bottle':
      return (
        <g {...line} fill="#c9cdbb">
          <path d="M-6-20V-12C-13-8-14-3-14 3V25H14V3C14-3 13-8 6-12V-20z" />
          <rect x="-7" y="-28" width="14" height="8" fill="#141414" />
          <path d="M-14 6H14V16H-14z" fill="#ffffff" />
        </g>
      )
    case 'Scrap':
      return (
        <g {...line} fill="#eceeea">
          <path d="M-22 4L-14-16 2-22 20-12 24 8 12 22-10 20z" />
          <path d="M-14-16L-2 0 2-22M-2 0L24 8M-2 0L-10 20" fill="none" />
        </g>
      )
  }
}
