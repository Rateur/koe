import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { DOCS, docsPages, frenchSpaces, parseDoc } from './docs'

const slugs = Object.values(DOCS).flat() as string[]
const pages = docsPages((lang, slug) => readFileSync(`src/docs/${lang}/${slug}.md`, 'utf8'))

describe('docs', () => {
  it('has every page in both languages, and no page the menu forgets', () => {
    for (const lang of ['en', 'fr']) expect(readdirSync(`src/docs/${lang}`).sort()).toEqual(slugs.map((slug) => `${slug}.md`).sort())
  })

  it('links only to pages, sections and repository files that exist', () => {
    const ids = new Map(pages.map(({ path, body }) => [path, new Set([...body.matchAll(/ id="([^"]+)"/g)].map(([, id]) => id))]))
    for (const { path, body } of pages) {
      for (const [, href] of body.matchAll(/href="([^"]+)"/g)) {
        const url = new URL(href, `https://koe.rateur.fr${path}`)
        const repo = /^https:\/\/github\.com\/Rateur\/koe\/(?:blob|tree|edit)\/(?:main|dev)\/([^#]+)/.exec(url.href)
        if (repo) expect(existsSync(decodeURIComponent(repo[1])), `${path} → ${href}`).toBe(true)
        if (url.host !== 'koe.rateur.fr' || !/\/docs\//.test(url.pathname)) continue
        const sections = ids.get(url.pathname)
        expect(sections, `${path} → ${href}`).toBeDefined()
        if (url.hash) expect(sections!.has(url.hash.slice(1)), `${path} → ${href}`).toBe(true)
      }
    }
  })

  it('gives French its no-break spaces, and leaves code alone', () => {
    expect(frenchSpaces('Dis « koe » : `a : b` ?')).toBe('Dis «\u00a0koe\u00a0»\u00a0: `a : b`\u00a0?')
    expect(frenchSpaces('| a | b |\n| :--- | ---: |')).toBe('| a | b |\n| :--- | ---: |')
  })

  it('names a note, and refuses a page without its title', () => {
    expect(parseDoc('x', 'fr', '---\ntitle: T\ndescription: D\n---\n> [!NOTE]\n> Bonjour.').html).toContain('À savoir')
    expect(() => parseDoc('x', 'en', '# No front matter')).toThrow('x.md')
  })
})
