// Pre-renderizado del build (ADR-0010): un HTML por página e idioma, con su <head> y su texto.
// Se ejecuta después de `vite build`: compila src/entry-server.tsx para Node, renderiza cada ruta
// y escribe dist/es.html, dist/es/cv.html… Vercel los sirve con cleanUrls.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { build } from 'vite'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const dist = resolve(root, 'dist')
const serverOut = resolve(root, 'node_modules/.prerender')

await build({
  root,
  logLevel: 'warn',
  build: {
    ssr: 'src/entry-server.tsx',
    outDir: serverOut,
    emptyOutDir: true,
    copyPublicDir: false,
  },
})

const { render, prerenderPaths } = await import(pathToFileURL(resolve(serverOut, 'entry-server.js')).href)
const template = await readFile(resolve(dist, 'index.html'), 'utf8')

// React 19 deja al principio los elementos que eleva al <head>.
const HOISTED = /^(?:<title>[\s\S]*?<\/title>|<meta\b[^>]*>|<link\b[^>]*>)/

function splitHead(html) {
  let head = ''
  let rest = html
  for (let m = rest.match(HOISTED); m; m = rest.match(HOISTED)) {
    head += m[0]
    rest = rest.slice(m[0].length)
  }
  return { head, body: rest }
}

// Las etiquetas del <head> llevan data-default: main.tsx las quita al arrancar y Seo pone las suyas.
const markDefault = (head) => head.replace(/<(title|meta|link)\b/g, '<$1 data-default')

for (const path of prerenderPaths()) {
  const { head, body } = splitHead(await render(path))
  if (!head.includes('<title>')) throw new Error(`${path}: sin <title>`)
  const lang = path.split('/')[1]
  const html = template
    .replace(/<html lang="[^"]*">/, `<html lang="${lang}">`)
    .replace(/<!-- seo:start -->[\s\S]*<!-- seo:end -->/, markDefault(head))
    .replace('<div id="root"></div>', `<div id="root">${body}</div>`)
  if (html === template) throw new Error(`${path}: la plantilla no tiene los marcadores`)
  const file = resolve(dist, `.${path}.html`)
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, html)
  console.log(`  ${path} → ${file.slice(root.length + 1)}`)
}

await rm(serverOut, { recursive: true, force: true })
