import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { searchFiles } from './docs'
import { search } from './search'

const [en, fr] = searchFiles((lang, slug) => readFileSync(`src/docs/${lang}/${slug}.md`, 'utf8')).map(({ entries }) => entries)
const pages = (query: string, index = fr) => search(index, query).map(({ url }) => url.replace(/^(\/fr)?\/docs\//, ''))

describe('search', () => {
  it('finds the page a reader is after', () => {
    expect(pages('installer')[0]).toMatch(/^getting-started\//)
    // Two pages speak of phones, the one on dictating and this one: both come at the top.
    expect(pages('comment installer koe sur mon telephone').slice(0, 2)).toContainEqual(expect.stringMatching(/^getting-started\//))
    expect(pages('conseils')[0]).toMatch(/^council\//)
    expect(pages('c’est quoi le conseil')[0]).toMatch(/^council\//)
    expect(pages('comment contribuer')[0]).toMatch(/^contributing\//)
    expect(pages('désinstaller')[0]).toBe('getting-started/#supprimer')
    expect(pages('how do I install koe?', en)[0]).toMatch(/^getting-started\//)
    expect(pages('codex', en)).toEqual(['getting-started/#other-agents'])
    expect(pages('vie privee')[0]).toMatch(/^privacy\//)
    expect(pages('council', en)[0]).toMatch(/^council\//)
    expect(pages('pull request', en)[0]).toMatch(/^contributing\//)
  })

  it('takes any case, accents or none, and the start of a word', () => {
    expect(pages('DICTÉE')).toEqual(pages('dictee'))
    expect(pages('dict').length).toBeGreaterThanOrEqual(pages('dictee').length)
  })

  it('gives nothing for nothing, for an unknown word, or for signs', () => {
    for (const query of ['', '  ', 'zzzz', '?!', '.*(']) expect(search(fr, query)).toEqual([])
  })

  it('marks the words asked for in the passage, and keeps the text as it was written', () => {
    const [first] = search([{ url: '/', page: 'P', text: `${'mot '.repeat(40)}Réunis le Conseil, puis décide.` }], 'reunis conseil')
    expect(first.excerpt.filter(([, asked]) => asked).map(([piece]) => piece)).toEqual(['Réunis', 'Conseil'])
    expect(first.excerpt.map(([piece]) => piece).join('')).toMatch(/^… mot .*Réunis le Conseil, puis décide\.$/)
  })
})
