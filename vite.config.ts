import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { defineConfig, type Plugin } from 'vite'
import { docsPages, fillPage, searchFiles, sitemap } from './src/lib/docs'
import { type Key } from './src/lib/i18n'
import { parts, say, type Part } from './src/lib/page'
import { escapeHtml } from './src/lib/prompt'

const text = (key: string) => escapeHtml(say('fr', key as Key))
const built = parts('fr')

// The page ships in French, filled in here, so link previews and visitors without JavaScript get the real words.
// main.ts fills the same places when the page is read in English.
function frenchPage(): Plugin {
  return {
    name: 'koe-french-page',
    transformIndexHtml: (html) =>
      html
        .replace(/(data-i18n="(\w+)"[^>]*>)(?=<\/)/g, (_, open, key) => open + text(key))
        .replace(/(data-i18n-html="(\w+)"[^>]*>)(?=<\/)/g, (_, open, key) => open + say('fr', key))
        .replace(/data-i18n-(content|placeholder|label)="(\w+)"/g, (all, attr, key) => `${all} ${attr === 'label' ? 'aria-label' : attr}="${text(key)}"`)
        .replace(/(data-part="(\w+)"[^>]*>)(?=<\/)/g, (_, open, part) => open + built[part as Part]),
  }
}

// The logo that opens the site is the same file in the home page and in the docs.
function opening(): Plugin {
  return {
    name: 'koe-opening',
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        const [, head, body] = readFileSync('src/opening.html', 'utf8').split(/<!--(?:head|body)-->\r?\n/)
        return html.replace('<!--opening-head-->', () => head.trim()).replace('<!--opening-body-->', () => body.trim())
      },
    },
  }
}

// The docs: each Markdown file of src/docs becomes a page of its own, in the frame of docs.html (src/lib/docs.ts).
function docs(): Plugin {
  const read = (lang: string, slug: string) => readFileSync(`src/docs/${lang}/${slug}.md`, 'utf8')
  const pages = () => docsPages(read)
  let out = 'dist'
  return {
    name: 'koe-docs',
    configResolved: (config) => void (out = config.build.outDir),
    configureServer(server) {
      server.watcher.on('change', (file) => /[\\/]src[\\/]docs[\\/]/.test(file) && server.ws.send({ type: 'full-reload' }))
      server.middlewares.use(async (request, response, next) => {
        const path = request.url!.split(/[?#]/)[0]
        if (!/^\/(fr\/)?docs(\/|$)/.test(path)) return next()
        try {
          const index = searchFiles(read).find((one) => one.path === path)
          if (index) return void response.setHeader('Content-Type', 'application/json').end(JSON.stringify(index.entries))
          const page = pages().find((one) => one.path === (path.endsWith('/') ? path : `${path}/`))
          if (!page) return next()
          response.setHeader('Content-Type', 'text/html')
          response.end(await server.transformIndexHtml(page.path, fillPage(readFileSync('docs.html', 'utf8'), page)))
        } catch (error) {
          next(error)
        }
      })
    },
    writeBundle() {
      const template = readFileSync(`${out}/docs.html`, 'utf8')
      const all = pages()
      for (const page of all) {
        mkdirSync(`${out}${page.path}`, { recursive: true })
        writeFileSync(`${out}${page.path}index.html`, fillPage(template, page))
      }
      rmSync(`${out}/docs.html`)
      for (const { path, entries } of searchFiles(read)) writeFileSync(`${out}${path}`, JSON.stringify(entries))
      writeFileSync(`${out}/sitemap.xml`, sitemap(all))
    },
  }
}

export default defineConfig({
  plugins: [opening(), frenchPage(), docs()],
  build: { rolldownOptions: { input: { index: 'index.html', docs: 'docs.html' } } },
})
