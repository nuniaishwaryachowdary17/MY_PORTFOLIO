import { useSyncExternalStore } from 'react'

/** Motion is on unless the visitor's system, or the button in the footer, says otherwise. */
const KEY = 'motion'
const QUERY = '(prefers-reduced-motion: reduce)'
const listeners = new Set<() => void>()
let override: 'on' | 'off' | null = null
let ready = false

function init() {
  if (ready || typeof window === 'undefined') return
  ready = true
  try {
    const saved = localStorage.getItem(KEY)
    if (saved === 'on' || saved === 'off') override = saved
  } catch {
    // Storage can be blocked. The system setting still applies.
  }
  window.matchMedia(QUERY).addEventListener('change', emit)
  sync()
}
function sync() {
  document.documentElement.dataset.motion = motionOn() ? 'on' : 'off'
}
function emit() {
  sync()
  listeners.forEach((l) => l())
}
function subscribe(l: () => void) {
  init()
  listeners.add(l)
  return () => listeners.delete(l)
}

export function motionOn() {
  init()
  // The system setting always wins, so the site never adds motion someone asked not to see.
  if (window.matchMedia(QUERY).matches) return false
  return override !== 'off'
}
export function setMotion(on: boolean) {
  override = on ? 'on' : 'off'
  try {
    localStorage.setItem(KEY, override)
  } catch {
    // The choice still holds for this visit.
  }
  emit()
}
export const useMotion = () => useSyncExternalStore(subscribe, motionOn, () => true)

const subReduced = (l: () => void) => {
  const m = window.matchMedia(QUERY)
  m.addEventListener('change', l)
  return () => m.removeEventListener('change', l)
}
export const useSystemReduced = () =>
  useSyncExternalStore(subReduced, () => window.matchMedia(QUERY).matches, () => false)
