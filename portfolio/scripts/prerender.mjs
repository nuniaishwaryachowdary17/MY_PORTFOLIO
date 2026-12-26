// Writes the finished HTML into dist/index.html, so the name and all text show before any script runs.
import { readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'

const { render } = await import(pathToFileURL(resolve('.ssr/entry-server.js')).href)
const fonts = readdirSync('dist/assets').filter(
  (f) => /^pinyon-script-latin-400.*\.woff2$/.test(f) || /^montserrat-latin-wght-normal.*\.woff2$/.test(f),
)
let html = readFileSync('dist/index.html', 'utf8')
const base = html.match(/src="([^"]*)assets\//)?.[1] ?? '/'
html = html.replace('<div id="root"></div>', () => `<div id="root">${render()}</div>`)
html = html.replace(
  '</title>',
  () =>
    '</title>\n    ' +
    fonts
      .map((f) => `<link rel="preload" href="${base}assets/${f}" as="font" type="font/woff2" crossorigin />`)
      .join('\n    '),
)
writeFileSync('dist/index.html', html)
rmSync('.ssr', { recursive: true })
console.log(`Prerendered dist/index.html (${Math.round(html.length / 1024)} KB)`)
