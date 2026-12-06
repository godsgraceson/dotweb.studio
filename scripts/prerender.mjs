import { readFile, writeFile } from 'node:fs/promises'
import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import { createServer, loadEnv } from 'vite'

const output = new URL('../dist/index.html', import.meta.url)
const server = await createServer({
  mode: 'production',
  server: { middlewareMode: true, ws: false, watch: null },
})
try {
  const { default: App } = await server.ssrLoadModule('/src/App.jsx')
  let html = (await readFile(output, 'utf8')).replace(
    '<div id="root"></div>',
    () => `<div id="root">${renderToString(createElement(App))}</div>`,
  )

  const { VITE_SITE_URL: siteUrl } = loadEnv('production', process.cwd())
  if (siteUrl) {
    const url = new URL(siteUrl)
    if (url.protocol !== 'https:' && url.protocol !== 'http:') {
      throw new Error('VITE_SITE_URL must be an HTTP or HTTPS URL.')
    }
    const homepage = `${url.origin}/`
    html = html
      .replace('content="/images/social-preview.jpg"', `content="${homepage}images/social-preview.jpg"`)
      .replace('</head>', `  <link rel="canonical" href="${homepage}" />\n    <meta property="og:url" content="${homepage}" />\n  </head>`)
  }
  await writeFile(output, html)
} finally {
  await server.close()
}
