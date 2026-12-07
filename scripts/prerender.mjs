import { readFile, writeFile, rm } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'
import path from 'node:path'

const root = process.cwd()
const htmlPath = path.join(root, 'dist', 'index.html')
const ssrEntry = path.join(root, 'dist-ssr', 'entry-server.mjs')

const { render } = await import(pathToFileURL(ssrEntry).href)
const appHtml = render()

let html = await readFile(htmlPath, 'utf8')
if (!html.includes('<div id="root"></div>')) {
  throw new Error('Prerender: could not find the empty #root container in dist/index.html')
}

html = html.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`)
await writeFile(htmlPath, html, 'utf8')
await rm(path.join(root, 'dist-ssr'), { recursive: true, force: true })

console.log('Prerendered dist/index.html')
