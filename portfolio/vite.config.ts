import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { site, person } from './src/content.ts'

/**
 * Social previews and canonical links need a full address.
 * Vercel provides one at build time. Set SITE_URL to use your own domain.
 */
const host = process.env.SITE_URL || process.env.VERCEL_PROJECT_PRODUCTION_URL || ''
const origin = host && (host.startsWith('http') ? host : `https://${host}`).replace(/\/$/, '')

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

function seo(): Plugin {
  return {
    name: 'seo',
    transformIndexHtml(html) {
      const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: `${person.firstName} ${person.lastName}`,
        alternateName: person.nickname,
        description: person.headline,
        email: `mailto:${person.email}`,
        sameAs: [person.github, person.linkedin],
        affiliation: { '@type': 'CollegeOrUniversity', name: 'Georgia State University' },
        ...(origin && { url: `${origin}/` }),
      }
      const tags = [
        `<title>${esc(site.title)}</title>`,
        `<meta name="description" content="${esc(site.description)}" />`,
        `<meta property="og:type" content="profile" />`,
        `<meta property="og:title" content="${esc(site.title)}" />`,
        `<meta property="og:description" content="${esc(site.description)}" />`,
        `<meta property="og:image" content="${origin}/social-preview.png" />`,
        `<meta property="og:image:width" content="1200" />`,
        `<meta property="og:image:height" content="630" />`,
        `<meta property="og:image:alt" content="Aishwarya Nuni, ML researcher and M.S. Computer Science student" />`,
        `<meta name="twitter:card" content="summary_large_image" />`,
        origin && `<link rel="canonical" href="${origin}/" />`,
        origin && `<meta property="og:url" content="${origin}/" />`,
        `<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>`,
      ]
      return html.replace('<!--seo-->', tags.filter(Boolean).join('\n    '))
    },
    generateBundle() {
      if (this.environment.name === 'ssr') return
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\n${origin ? `Sitemap: ${origin}/sitemap.xml\n` : ''}`,
      })
      if (origin)
        this.emitFile({
          type: 'asset',
          fileName: 'sitemap.xml',
          source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${origin}/</loc></url></urlset>\n`,
        })
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), seo()],
  build: { target: 'es2022', chunkSizeWarningLimit: 600 },
})
