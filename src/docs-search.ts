// The search of the docs, over the page: Ctrl K, / or its button opens it, the arrows move through what it finds,
// Enter opens, Escape closes. Its words are already in the page (src/lib/docs.ts); its index loads the first time.
import { search, type Entry } from './lib/search'

const dialog = document.querySelector<HTMLDialogElement>('.search')!
const input = dialog.querySelector('input')!
const status = dialog.querySelector<HTMLElement>('[role=status]')!
const list = dialog.querySelector('ul')!
const ask = dialog.querySelector<HTMLElement>('.search-ask')!
const openers = [...document.querySelectorAll<HTMLButtonElement>('[data-search]')]

let index: Promise<Entry[]> | undefined
const load = () =>
  (index ??= fetch(dialog.dataset.index!).then((answer) => {
    if (!answer.ok) throw new Error(`The docs' index answered ${answer.status}`)
    return answer.json() as Promise<Entry[]>
  }))

let rows: HTMLAnchorElement[] = []
let active = 0
function point(to: number) {
  active = to
  rows.forEach((row, i) => row.setAttribute('aria-selected', String(i === to)))
  if (rows[to]) input.setAttribute('aria-activedescendant', rows[to].id)
  else input.removeAttribute('aria-activedescendant')
}

const el = (tag: string, text = '') => Object.assign(document.createElement(tag), { textContent: text })

async function find() {
  const query = input.value.trim()
  let said = ''
  let found: ReturnType<typeof search> = []
  try {
    if (query) found = search(await load(), query)
    if (query !== input.value.trim()) return // typed on while the index was loading
    if (query) said = found.length > 1 ? status.dataset.many!.replace('{n}', String(found.length)) : status.dataset[found.length ? 'one' : 'none']!.replace('{q}', () => query)
  } catch (error) {
    console.warn(error)
    index = undefined // the next letter tries again
    said = status.dataset.failed!
  }
  status.textContent = said
  ask.hidden = !query || found.length > 0
  rows = found.map(({ url, page, section, excerpt }, i) => {
    const row = Object.assign(document.createElement('a'), { id: `found-${i}`, href: url, tabIndex: -1 })
    row.setAttribute('role', 'option')
    const title = el('b', section ?? page)
    if (section) title.append(' ', el('small', page))
    const passage = el('span')
    passage.append(...excerpt.map(([piece, asked]) => (asked ? el('mark', piece) : piece)))
    row.append(title, passage)
    row.addEventListener('pointermove', () => active !== i && point(i))
    row.addEventListener('click', () => dialog.close())
    return row
  })
  list.replaceChildren(...rows)
  list.scrollTop = 0
  input.setAttribute('aria-expanded', String(rows.length > 0))
  point(0)
}

function open() {
  if (dialog.open) return
  dialog.showModal()
  input.select()
  load().catch(() => (index = undefined))
}

input.addEventListener('input', () => void find())
input.addEventListener('keydown', (event) => {
  const step = { ArrowDown: 1, ArrowUp: -1 }[event.key]
  if (step && rows.length) {
    event.preventDefault()
    point((active + step + rows.length) % rows.length)
    rows[active].scrollIntoView({ block: 'nearest' })
  }
  if (event.key === 'Enter' && !event.isComposing) rows[active]?.click()
})
// A press on the night around the sheet closes it, as Escape does.
dialog.addEventListener('pointerdown', (event) => event.target === dialog && dialog.close())
dialog.querySelector('button')!.addEventListener('click', () => dialog.close())
addEventListener('keydown', (event) => {
  const typing = (event.target as HTMLElement).closest?.('input, textarea')
  if ((event.key.toLowerCase() === 'k' && (event.ctrlKey || event.metaKey)) || (event.key === '/' && !typing)) {
    event.preventDefault()
    open()
  }
})
const mac = /Mac|iPhone|iPad/.test(navigator.platform)
for (const button of openers) {
  button.hidden = false
  if (mac) button.querySelector('kbd')!.textContent = '⌘ K'
  button.addEventListener('click', open)
}
