import { portrait } from '../content'

const W = 800
const H = 1000
let cached: Promise<HTMLCanvasElement> | null = null

/** The sharp portrait as a canvas. Uses the photo if there is one, otherwise a drawn nameplate. */
export function portraitSource() {
  cached ??= make()
  return cached
}

async function make() {
  const c = document.createElement('canvas')
  c.width = W
  c.height = H
  const g = c.getContext('2d')!
  if (portrait.photo) {
    const img = new Image()
    img.src = import.meta.env.BASE_URL + portrait.photo.replace(/^\//, '')
    try {
      await img.decode()
      const s = Math.max(W / img.width, H / img.height)
      g.drawImage(img, (W - img.width * s) / 2, (H - img.height * s) / 3, img.width * s, img.height * s)
      return c
    } catch {
      // Fall through to the nameplate if the file is missing.
    }
  }
  await document.fonts.load('400 400px "Pinyon Script"', 'Ash').catch(() => [])
  g.fillStyle = '#141414'
  g.font = '400 420px "Pinyon Script", cursive'
  g.textAlign = 'center'
  g.fillText('Ash', W / 2 + 10, 670)
  return c
}
