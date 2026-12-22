// The docs' search. The index is written with the site (src/lib/docs.ts), one entry per section, and read in the browser.
export interface Entry {
  url: string
  page: string
  /** Missing for what comes before a page's first section. */
  section?: string
  /** The page's own summary, on that first entry: as good as its title to say what it is about. */
  lede?: string
  text: string
}
export interface Found extends Entry {
  /** The passage that matched, cut in pieces: true for a word that was asked for. */
  excerpt: [string, boolean][]
}

/** Lower case without accents, each letter staying at its place, so a passage found here can be cut from the original. */
const fold = (text: string) => text.replace(/\P{ASCII}/gu, (letter) => letter.normalize('NFD')[0]).toLowerCase()
const LETTER = '[\\p{L}\\p{N}]'

// The words a question is made of, in English and French, without accents. « ton » and « son » stay out: here they are also a tone and a sound.
const FILLERS = new Set(
  (
    'an and are at be by can could do does for from get how if in into is it its me much my of on or our should that the their there this to was we what when where which who why will with would you your ' +
    'au aux avec ca ce ces cette combien comment dans de des du elle en est et faire fait faut il ils je la le les leur ma mes mon ne nous ou par pas peut peux pour pourquoi qu quand que quel quelle quelles quels qui quoi sa se ses si sont sur ta te tes tu un une va veux vous'
  ).split(' '),
)

/** The sections that hold the words asked for, best first. Words match from their start; rare ones count more than common ones. */
export function search(index: Entry[], query: string): Found[] {
  const typed = fold(query).match(/[\p{L}\p{N}]+/gu) ?? []
  // « l’idée » is about « idée »; « conseils » also finds « conseil », and « installer » finds « installation ».
  const telling = typed.filter((word) => word.length > 1 && !FILLERS.has(word))
  const words = new Set(telling.length ? telling : typed)
  const folded = index.map(({ page, section, lede = '', text }) => ({ page: fold(page), title: fold(section ?? `${page} ${lede}`), text: fold(text) }))
  const wanted = [...words]
    .map((word) => {
      const term = word.replace(/(?<=.{4})(?:er|ez|es|ed|ing|e)$|(?<=...)s$|(?<=.[aeo]u)x$/, '')
      const at = new RegExp(`(?<!${LETTER})${term}${LETTER}*`, 'gu')
      const count = (text: string) => text.match(at)?.length ?? 0
      const exact = new RegExp(`(?<!${LETTER})${word}(?!${LETTER})`, 'u')
      const scores = folded.map(({ page, title, text }) => {
        const inside = Math.min(count(text), 4) / 4
        const near = (count(title) ? 3 : 0) + (count(page) ? 0.5 : 0) + inside
        return near ? 1 + near + (exact.test(`${title} ${text}`) ? 1 : 0) : 0
      })
      const holders = scores.filter(Boolean).length
      return { term, scores, weight: holders ? 0.1 + Math.log(index.length / holders) : 0 }
    })
    .filter(({ weight }) => weight)
    .sort((a, b) => b.weight - a.weight)

  const covers = index.map((_, i) => wanted.reduce((sum, { scores, weight }) => sum + (scores[i] ? weight : 0), 0))
  const enough = Math.max(0, ...covers) * 0.6
  return index
    // The menu goes from what every reader needs to what few do: between two close answers, the first one wins.
    .map((entry, i) => ({ entry, i, score: wanted.reduce((sum, { scores, weight }) => sum + scores[i] * weight, 0) * (1 - (0.25 * i) / index.length) }))
    .filter(({ i, score }) => score && covers[i] >= enough)
    .sort((a, b) => b.score - a.score)
    .map(({ entry, i }) => ({ ...entry, excerpt: excerpt(entry.text, folded[i].text, wanted.map(({ term }) => term)) }))
}

function excerpt(text: string, folded: string, terms: string[]): Found['excerpt'] {
  const words = (one: string) => new RegExp(`(?<!${LETTER})(?:${one})${LETTER}*`, 'gu')
  const first = terms.map((term) => folded.search(words(term))).find((at) => at >= 0) ?? 0
  const start = first < 60 ? 0 : text.indexOf(' ', first - 50) + 1
  const space = text.indexOf(' ', start + 150)
  const end = space < 0 ? text.length : space
  const pieces: Found['excerpt'] = start ? [['… ', false]] : []
  let from = start
  for (const { 0: word, index: at } of folded.slice(start, end).matchAll(words(terms.join('|')))) {
    pieces.push([text.slice(from, start + at), false], [text.slice(start + at, start + at + word.length), true])
    from = start + at + word.length
  }
  pieces.push([end < text.length ? text.slice(from, end).replace(/[\s.,;:…]+$/, '') + '…' : text.slice(from), false])
  return pieces.filter(([piece]) => piece)
}
