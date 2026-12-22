import './style.css'
import skill from '../plugins/koe/skills/koe/SKILL.md?raw'
import { arrive, goHome } from './crossing'
import { copy } from './lib/copy'
import { facts, fill, pageLang, words, type Key, type Lang } from './lib/i18n'
import { PROMPT_COLS, parts, say, stripsHtml, type Part } from './lib/page'
import { claudeLink, escapeHtml, handoff, skillBody, wrapPrompt, type PromptLine } from './lib/prompt'
import { createVoice, type Voice, type VoiceState } from './scene/voice'
import type { createWorld } from './scene/world.js'

// The page is the truth (the words, the links, the prompt you can copy). Behind it, the voice glows from one end to the
// other and the 3D tape lands on the page's own positions. Native scroll drives everything.

type World = Awaited<ReturnType<typeof createWorld>>

const $ = <T extends HTMLElement>(selector: string, root: ParentNode = document) => root.querySelector<T>(selector)!
const all = <T extends HTMLElement>(selector: string, root: ParentNode = document) => [...root.querySelectorAll<T>(selector)]
const html = document.documentElement

// shortcut: the choice lives in the link (?lang=); remember it across visits if people ask for it.
const params = new URLSearchParams(location.search)
let lang: Lang = (params.get('lang') as Lang | null) ?? pageLang(navigator.languages)
if (!(lang in words)) lang = 'en'
const t = words[lang]
const reducedQuery = matchMedia('(prefers-reduced-motion: reduce)')
let reduced = reducedQuery.matches
const phoneQuery = matchMedia('(max-width: 760px)')
let phone = phoneQuery.matches

// Words: the build wrote the French (vite.config.ts); this writes the same places in English.
if (lang !== 'fr') {
  html.lang = lang
  const text = (key: string | undefined) => say(lang, key as Key)
  for (const el of all('[data-i18n]')) el.textContent = text(el.dataset.i18n)
  // Our own strings only, never anything a visitor typed.
  for (const el of all('[data-i18n-html]')) el.innerHTML = text(el.dataset.i18nHtml)
  for (const el of all('[data-i18n-content]')) el.setAttribute('content', text(el.dataset.i18nContent))
  for (const el of all('[data-i18n-label]')) el.setAttribute('aria-label', text(el.dataset.i18nLabel))
  for (const el of all<HTMLTextAreaElement>('[data-i18n-placeholder]')) el.placeholder = text(el.dataset.i18nPlaceholder)
  const built = parts(lang)
  for (const el of all('[data-part]')) el.innerHTML = built[el.dataset.part as Part]
}
const otherLang: Lang = lang === 'fr' ? 'en' : 'fr'
// The docs have an address of their own in each language.
if (lang !== 'fr') for (const link of all<HTMLAnchorElement>('a[href^="/fr/docs/"]')) link.href = link.getAttribute('href')!.slice(3)
for (const link of all<HTMLAnchorElement>('.lang')) {
  link.href = `?lang=${otherLang}`
  link.hreflang = otherLang
}

// Titles are said word after word (style.css, .say). The whole sentence stays in one piece for screen readers.
function splitTitle(el: HTMLElement) {
  const text = el.textContent!
  let at = 0
  const spoken = text.split(' ').map((word) => {
    const span = `<span class="w" style="--at:${at}ms">${escapeHtml(word)}</span>`
    // a long word takes longer to say, and one breathes after a stop
    at += 10 + 12 * word.length + (/[.,:?!]$/.test(word) ? 70 : 0)
    return span
  })
  el.innerHTML = `<span class="sr">${escapeHtml(text)}</span><span aria-hidden="true">${spoken.join(' ')}</span>`
  el.classList.add('say')
}
all('.st-title, .council h2, .try h2, .proof h2, .install h2, .support h2').forEach(splitTitle)
// The first line is speech: its letters swell with the waves that pass behind it. The second one never moves: it is the frame.
splitTitle($('h1 .speech'))
for (const word of all('h1 .speech .w')) word.innerHTML = [...word.textContent!].map((letter) => `<span>${escapeHtml(letter)}</span>`).join('')
$('h1 .speech').classList.remove('say')
const letters = all('h1 .speech .w span').map((el) => ({ el, x: 0, y: 0, weight: 0 }))
const hearing = new IntersectionObserver(
  (entries) => {
    for (const { isIntersecting, target } of entries) if (isIntersecting) target.classList.add('heard')
  },
  { rootMargin: '0px 0px -18% 0px' },
)
all('h2.say').forEach((title) => title.classList.contains('st-title') || hearing.observe(title))

// The prompt, as strips of tape: as many characters a line as the screen has room for.

const promptSection = $('#prompt')
const sheet = $('.sheet')
const strips = $('.strips')
let promptLines: PromptLine[] = []

function renderStrips() {
  const font = parseFloat(getComputedStyle(strips).fontSize)
  const ch = font * 0.6
  // from the left of the sheet's column, which .launch shares, to the page's right margin, less the sheet's own edges
  const { paddingLeft, paddingRight } = getComputedStyle(sheet)
  const margin = parseFloat(getComputedStyle(promptSection).paddingRight)
  const room = html.clientWidth - $('.launch').getBoundingClientRect().left - margin - parseFloat(paddingLeft) - parseFloat(paddingRight) - 2
  const cols = Math.max(28, Math.min(phone ? 60 : PROMPT_COLS, Math.floor(room / ch) - 2))
  promptLines = wrapPrompt(t.prompt, cols)
  strips.innerHTML = stripsHtml(promptLines)
}
// The build's lines are as long as a computer screen allows. Until they fit this screen, the styles for pages
// without JavaScript keep them inside it; let them out earlier and they widen a phone's page, and the room measured with it.
renderStrips()
html.classList.add('js')
strips.removeAttribute('tabindex') // nothing left to scroll in it

// The logo stays in its corner once the header leaves (style.css, .away), and leads back to the first screen at once.
new IntersectionObserver(([{ isIntersecting }]) => html.classList.toggle('away', !isIntersecting), { rootMargin: '-45px 0px 0px' }).observe($('.corner'))
$('.brand').addEventListener('click', (event) => {
  if (event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
  event.preventDefault()
  const jump = () => {
    history.pushState(null, '', location.pathname + location.search) // a step back returns to the section
    scrollTo({ top: 0, behavior: 'instant' })
  }
  if (scrollY < innerHeight / 2) scrollTo({ top: 0, behavior: moves() ? 'smooth' : 'instant' })
  else if (moves()) void goHome(jump)
  else jump()
})

// A link to a section jumps there at once, behind a short crossfade: scrolling would run the whole story past you.
for (const link of all<HTMLAnchorElement>('a[href^="#"]')) {
  link.addEventListener('click', (event) => {
    if (!document.startViewTransition || reduced) return
    event.preventDefault()
    document.startViewTransition(() => {
      history.pushState(null, '', link.hash)
      const section = $(link.hash)
      section.scrollIntoView()
      section.tabIndex = -1
      section.focus({ preventScroll: true })
    })
  })
}

// Copying

for (const button of all<HTMLButtonElement>('[data-copy]')) {
  button.addEventListener('click', async () => {
    if (!(await copy(button.dataset.copy!))) return
    sayFrom(button)
    button.textContent = t.copiedShort
    setTimeout(() => (button.textContent = t.copy), 1600)
  })
}

const copyPrompt = $<HTMLButtonElement>('.copy-prompt')
copyPrompt.addEventListener('click', async () => {
  const copied = await copy(t.prompt)
  $('.copy-state').textContent = copied ? t.copiedPrompt : t.copyFailed
  if (!copied) return
  sayFrom(copyPrompt)
  copyPrompt.textContent = t.copiedShort
  setTimeout(() => (copyPrompt.textContent = t.copyPrompt), 1600)
})

// Try it: the note goes to Claude, or to the clipboard, wrapped in Koe's instructions.

const body = skillBody(skill)
const note = $<HTMLTextAreaElement>('#note')
const page = $('.page') // the sheet it is written on
const WORD = 0.42 // how bright a word leaves it
const tryStatus = $('#try-status')

// A plain link rather than window.open, so no popup blocker gets in the way; its target follows the note.
const open = $<HTMLAnchorElement>('#open')
const followNote = () => (open.href = claudeLink(handoff(body, note.value)))
let wordsSaid = 0
note.addEventListener('input', () => {
  followNote()
  // each word you say leaves as a wave; a pasted text says its first few
  const count = note.value.split(/\s+/).filter(Boolean).length
  for (let i = 0; i < Math.min(4, count - wordsSaid); i++) setTimeout(() => sayFrom(page, WORD), i * 130)
  wordsSaid = count
  kick()
})
followNote()

function voiceNote(): string | null {
  // what the box shows is what leaves, the example included
  if (!note.value && demo) {
    note.value = t.sample
    note.dispatchEvent(new Event('input'))
  }
  const text = note.value.trim()
  if (!text) {
    tryStatus.textContent = t.empty
    note.focus()
  }
  return text || null
}

open.addEventListener('click', async (event) => {
  const text = voiceNote()
  if (!text) return event.preventDefault()
  // Started during the click, while the page still has focus; Claude opens next to it.
  tryStatus.textContent = (await copy(handoff(body, text))) ? t.copiedOpen : t.copyFailed
})

$('#copy-note').addEventListener('click', async () => {
  const text = voiceNote()
  if (text) tryStatus.textContent = (await copy(handoff(body, text))) ? t.copied : t.copyFailed
})

$('#sample').addEventListener('click', () => {
  note.value = t.sample
  note.dispatchEvent(new Event('input'))
  tryStatus.textContent = ''
  note.focus()
})

// Nobody has written yet: the first time the box comes into view it shows how it goes. Someone dictates in it, word by word.
const DEMO_WORDS = 24
let demo = ''
async function showHow() {
  for (const word of t.sample.split(' ').slice(0, DEMO_WORDS)) {
    if (note.value || document.activeElement === note || !moves()) break
    demo += (demo && ' ') + word
    note.placeholder = `${demo}…`
    sayFrom(page, WORD)
    kick()
    // a long word takes longer to say, and one breathes after a stop
    await new Promise((resolve) => setTimeout(resolve, 200 + 45 * word.length + (/[.,]$/.test(word) ? 260 : 0)))
  }
}
note.addEventListener('focus', () => {
  demo = ''
  note.placeholder = t.notePlaceholder
  kick()
})
new IntersectionObserver(
  ([{ isIntersecting }], observer) => {
    if (!isIntersecting) return
    observer.disconnect()
    void showHow()
  },
  { threshold: 0.6 },
).observe(page)

// Each way to help is a voice: they speak in turn while they are on screen, and the one you point at answers.
const asks = all('.asks a')
let chorus = 0
let nextVoice = 0
new IntersectionObserver(
  ([{ isIntersecting }]) => {
    clearInterval(chorus)
    if (isIntersecting) chorus = window.setInterval(() => sayFrom(asks[nextVoice++ % asks.length], 0.35), 1300)
  },
  { threshold: 0.4 },
).observe($('.asks'))
for (const ask of asks) ask.addEventListener('pointerenter', () => sayFrom(ask, 0.35))

// Install: one tab per way in. Without JavaScript the three show one after the other.

const tabs = all<HTMLButtonElement>('[role="tab"]')
const tabList = $('.tabs')
tabList.hidden = false

// The line under the chosen tab: its place, and its width in hundredths of a hundred pixels.
function underline() {
  const tab = tabs.find((one) => one.tabIndex === 0)!
  tabList.style.setProperty('--tab-x', `${tab.offsetLeft}px`)
  tabList.style.setProperty('--tab-w', String(tab.offsetWidth / 100))
}

function select(tab: HTMLButtonElement, focus = false) {
  for (const other of tabs) {
    const selected = other === tab
    other.setAttribute('aria-selected', String(selected))
    other.tabIndex = selected ? 0 : -1
    $(`#${other.getAttribute('aria-controls')}`).hidden = !selected
  }
  underline()
  if (focus) tab.focus()
}

select(tabs[0])
void document.fonts.ready.then(underline)
tabs.forEach((tab, i) => {
  tab.addEventListener('click', () => select(tab))
  // Arrow keys, Home and End move between tabs, as screen readers expect.
  tab.addEventListener('keydown', (event) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key]
    if (event.key === 'Home') select(tabs[0], true)
    else if (event.key === 'End') select(tabs[tabs.length - 1], true)
    else if (step) select(tabs[(i + step + tabs.length) % tabs.length], true)
    else return
    event.preventDefault()
  })
})

// The story: you talk, Koe strikes, Koe asks, Claude gets the frame.

const steps = all('.step')
const stage = $('.stage')
const flag = $('#flag')
const hudStep = $('[data-hud="step"]')
const hudStruck = $('[data-hud="struck"]')
const questions = all('.qs li')
const answer = $('.answer')
const callouts = $('.callouts')

// Labels drawn from points of the 3D tape: a hairline and a few words.
function callout(className: string, label: string) {
  const el = document.createElement('span')
  el.className = className
  el.innerHTML = `<i></i><span>${label}</span>`
  callouts.append(el)
  return el
}
const factEls = facts[lang].map(([, label], i) => callout('co up', `<b>${String(i + 1).padStart(2, '0')}</b>${escapeHtml(label)}`))
const checkEl = callout('co down check', escapeHtml(t.toCheck))
// The prompt's frame, drawn while the tape flies into it.
const ghost = document.createElement('div')
ghost.className = 'ghost'
ghost.style.cssText = 'position:absolute;left:0;top:0;border:1px solid var(--hair);opacity:0;transition:opacity .3s'
callouts.append(ghost)
const markCalls = all('.mark-call')

let lastStep = -1
function showStep(n: number) {
  if (n === lastStep) return
  lastStep = n
  steps.forEach((step, i) => {
    step.classList.toggle('on', i + 1 === n)
    // without the pinned stage every title is on the page at once
    $('.st-title', step).classList.toggle('heard', i + 1 === n || !html.classList.contains('has3d'))
  })
  hudStep.textContent = n ? fill(t.stepCount, { n }) : ''
}

function storyDom(T: number) {
  stage.classList.toggle('done', T > 4.3)
  // the first title waits for the tape to have gone by
  showStep(T < 0.8 ? 0 : T < 2 ? 1 : T < 3 ? 2 : T < 4 ? 3 : 4)
  // Koe's questions, then the answer: each is said once as it comes in.
  ;[...questions, answer].forEach((el, i) => {
    const on = reduced ? T >= 3 : T >= (el === answer ? 3.55 : 3.14 + i * 0.1)
    if (on === el.classList.contains('typed')) return
    el.classList.toggle('typed', on)
    if (on && T < 4) setTimeout(() => sayFrom(el, 0.3), 260)
  })
}

// Scroll -> story

interface Slot {
  left: number
  docTop: number
  w: number
  h: number
}

const markSlot = $('.mark-slot')
const geom = {
  vw: 0,
  vh: 0,
  flagTop: 0,
  flagLen: 1,
  sheet: { left: 0, docTop: 0, width: 0, height: 0 },
  // where the sheet stops, from the top of the screen
  F: 40,
  lines: [] as (PromptLine & { rect: { x: number; y: number; w: number; h: number } })[],
  markSlot: { left: 0, docTop: 0, w: 0, h: 0 } as Slot,
  note: { left: 0, docTop: 0, w: 0, h: 0 } as Slot,
  council: { left: 0, docTop: 0, w: 0, h: 0 } as Slot,
  against: { left: 0, docTop: 0, w: 0, h: 0 } as Slot,
  install: { left: 0, docTop: 0, w: 0, h: 0 } as Slot,
  // The light words the waves must not dazzle: on the page, then those of each step of the pinned stage (from its top).
  words: [] as Slot[],
  stageWords: [[], [], [], []] as Slot[][],
  stripPx: 20,
  stripFont: 12.4,
}

function slot(el: HTMLElement, y: number): Slot {
  const r = el.getBoundingClientRect()
  return { left: r.left, docTop: r.top + y, w: r.width, h: r.height }
}

/** The boxes of the words themselves, line by line, dy pixels lower than on the screen. */
function wordBoxes(selector: string, dy: number): Slot[] {
  return all(selector).flatMap((el) => {
    const range = document.createRange()
    range.selectNodeContents(el)
    return [...range.getClientRects()].filter((r) => r.width > 2).map((r) => ({ left: r.left, docTop: r.top + dy, w: r.width, h: r.height }))
  })
}

/** From what speaks to the nearest light words on the screen, in screen heights. */
function nearestWords(y: number, T: number): number {
  const { vh, flagTop } = geom
  const { x, halfW, halfH, away } = sound
  const from = sound.y + away * vh // as in the shader: pushed down, its circles measured from where they started
  const far = (r: Slot, top: number) => {
    if (top > vh || top + r.h < 0) return 99
    return Math.hypot(Math.max(r.left - x - halfW, 0, x - halfW - r.left - r.w), Math.max(top - from - halfH, 0, from - halfH - top - r.h)) / vh - away
  }
  const stageTop = Math.max(0, flagTop - y)
  const said = T > 0.75 && T < 5 ? geom.stageWords[Math.max(0, Math.floor(T) - 1)] : []
  return Math.max(0.02, Math.min(99, ...geom.words.map((r) => far(r, r.docTop - y)), ...said.map((r) => far(r, r.docTop + stageTop))))
}

function measure() {
  const y = scrollY
  geom.vh = innerHeight
  geom.vw = innerWidth
  geom.flagTop = flag.offsetTop
  geom.flagLen = Math.max(1, flag.offsetHeight - geom.vh)
  const r = sheet.getBoundingClientRect()
  geom.sheet = { left: r.left, docTop: r.top + y, width: r.width, height: r.height }
  // The sheet reaches its place exactly when the pinned stage lets go.
  geom.F = Math.max(40, geom.sheet.docTop - (geom.flagTop + geom.flagLen))
  geom.lines = all('.ln', strips).map((el, i) => {
    const q = el.getBoundingClientRect()
    return { ...promptLines[i], rect: { x: q.left - r.left, y: q.top - r.top, w: q.width, h: q.height } }
  })
  geom.markSlot = slot(markSlot, y)
  for (const letter of letters) {
    const q = letter.el.getBoundingClientRect()
    letter.x = q.left + q.width / 2
    letter.y = q.top + q.height / 2 + y
  }
  geom.note = slot(page, y)
  geom.council = slot($('.council'), y)
  geom.against = slot($('.side.against'), y)
  geom.install = slot($('.install'), y)
  geom.words = wordBoxes('h1 .w, h1 .frame, .lede, .hero .textlink, .try .w, .hint, .support .w, .support-line, .statement', y)
  geom.stageWords = [1, 2, 3, 4].map((n) => wordBoxes(`[data-step="${n}"] .w, [data-step="${n}"] .st-line, [data-step="${n}"] .answer`, -stage.getBoundingClientRect().top))
  geom.stripPx = parseFloat(getComputedStyle(strips).lineHeight)
  geom.stripFont = parseFloat(getComputedStyle(strips).fontSize)
}

// The story value T: 0 at the top, then 1 to 5 through the pinned section's four stages.
const STAGES = [0, 0.27, 0.57, 0.76, 1]
function storyT(y: number): number {
  if (y < geom.flagTop) return y / Math.max(1, geom.flagTop)
  const f = Math.min(1, (y - geom.flagTop) / geom.flagLen)
  for (let i = 0; i < 4; i++) if (f <= STAGES[i + 1]) return 1 + i + (f - STAGES[i]) / (STAGES[i + 1] - STAGES[i])
  return 5
}

// Under reduced motion the tape shows one composed still per stage.
const STILLS = [0, 1.42, 2.8, 3.95, 5]
function stillT(T: number): number {
  if (T < 0.92) return 0
  if (T < 2) return STILLS[1]
  if (T < 3) return STILLS[2]
  if (T < 4) return STILLS[3]
  return 5
}

let world: World | null = null
const canvas = $<HTMLCanvasElement>('.world')

// The voice, behind everything (scene/voice.ts). It is loud while you talk, falls silent as Koe strikes the noise,
// splits in two for the council, answers what you type, warms the install section and goes back into the logo.
let voice: Voice | null = null
let hushed = false
const hush = $<HTMLButtonElement>('.hush')
const sound: VoiceState = {
  x: innerWidth, y: innerHeight, halfW: 0, halfH: 0, level: 1, carry: 1.85, away: 0, calm: 0, reach: 99, front: 9,
  zone: { top: 0, bottom: 0, edge: 2, warm: 0 },
}
try {
  voice = createVoice($<HTMLCanvasElement>('.voice'), t.monologue.replace(/~~|\?\?/g, ''), phone)
  // Coming from the docs to a section, the voice waits under the cover with the rest of the page (src/crossing.ts).
  if (html.classList.contains('crossing') && location.hash) $('.voice').style.zIndex = '0'
} catch (error) {
  console.warn(error) // the page keeps its CSS backgrounds
}
// The button that stops the waves, when there are any to stop.
const offerHush = () => (hush.hidden = reduced || !voice)
offerHush()
const silence = () => {
  voice = null
  html.classList.remove('speaks')
  offerHush()
}
$('.voice').addEventListener('webglcontextlost', silence)
const voiceReady = voice?.ready.then(
  () => {
    voice?.draw(sound, 0)
    html.classList.add('speaks')
    kick()
  },
  (error) => {
    console.warn(error)
    silence()
  },
)

// One button stops everything that moves by itself.
const moves = () => !reduced && !hushed
hush.addEventListener('click', () => {
  hushed = !hushed
  hush.setAttribute('aria-label', hushed ? t.unhush : t.hush)
  html.classList.toggle('hushed', hushed)
  kick()
})

/** Something on the page speaks: one wave leaves it, in its shape. */
function sayFrom(el: Element, strength = 0.5) {
  if (!voice || !moves()) return
  const r = el.getBoundingClientRect()
  if (r.bottom < 0 || r.top > innerHeight) return
  voice.say(r.left + r.width / 2, r.top + r.height / 2, r.width / 2, r.height / 2, strength)
  kick()
}

const clamp01 = (x: number) => Math.min(1, Math.max(0, x))
const soft = (x: number) => clamp01(x) ** 2 * (3 - 2 * clamp01(x))
const mix = (a: number, b: number, k: number) => a + (b - a) * k
type Speaker = Omit<VoiceState, 'front' | 'zone' | 'reach'>
let speaker = 'note'
let struckShare = 0
let turn = 1 // the voice leaves; at the end of the page it comes back

/** Who speaks at this point of the story and of the page: the note, the box you write in, or the logo. */
function whoSpeaks(T: number, y: number): [string, Speaker] {
  const { vw, vh } = geom
  const seen = (r: Slot) => soft((vh - (r.docTop - y)) / (vh * 0.6)) * soft((r.docTop + r.h - y) / (vh * 0.4))
  const middle = (r: Slot) => ({ x: r.left + r.w / 2, y: r.docTop - y + r.h / 2 })
  const [written, ended] = [T >= 5 ? seen(geom.note) : 0, seen(geom.markSlot)]
  // the lines hold until the next speaker is really there
  if (ended > 0.5) {
    // back into the logo: the waves are as long as its bar
    const m = geom.markSlot
    return ['logo', { ...middle(m), halfW: (m.w * 220) / 724, halfH: 0, level: ended, carry: phone ? 0.75 : 1.15, away: 0, calm: 0 }]
  }
  if (written > 0.5) return ['box', { ...middle(geom.note), halfW: geom.note.w / 2, halfH: geom.note.h / 2, level: written * 0.5, carry: 0.9, away: 0, calm: 1 }]
  // The note: from the corner the tape runs to, then from under the word being read. As Koe strikes the noise the voice is
  // pushed away and its circles flatten: what is left is straight, quiet lines, and they stay behind the rest of the page.
  const k = soft((T - 0.1) / 0.8)
  const order = T >= 3 ? 1 : T >= 2 ? struckShare : 0
  const from = phone ? { x: vw * 1.12, y: vh * 0.54, carry: 0.95 } : { x: vw * 1.01, y: vh * 1.12, carry: 1.85 }
  return ['note', {
    x: mix(from.x, vw * 0.5, k), y: mix(from.y, vh * mix(1.16, 1, order), k), halfW: 0, halfH: 0,
    level: html.classList.contains('has3d') ? mix(1, 0.75, order) : mix(1, 0.6, soft(y / vh)),
    carry: mix(mix(from.carry, 1.5, k), 2.4, order), away: 30 * order ** 3, calm: html.classList.contains('has3d') ? order * soft((T - 4.6) / 0.4) : soft(y / vh),
  }]
}

function listen(T: number, y: number, dt: number) {
  const { vh, council, against, install } = geom
  const [who, to] = whoSpeaks(T, y)
  turn = who === 'logo' ? -1 : 1
  // While the page opens the voice first speaks from the logo, then drifts to its place.
  // After a jump it is there already.
  const a = !moves() || Math.abs(y - lastY) > 2 * vh ? 1 : 1 - Math.exp(-(sound.front < 9 ? 3 * soft((sound.front - 0.7) / 2) : 3.2) * dt)
  if (who !== speaker) {
    // someone else speaks: this one falls silent first
    sound.level -= sound.level * (!moves() ? 1 : 1 - Math.exp(-7 * dt))
    if (sound.level < 0.02) {
      Object.assign(sound, to, { level: 0 })
      speaker = who
    }
  }
  if (who === speaker) for (const key of Object.keys(to) as (keyof Speaker)[]) sound[key] += (to[key] - sound[key]) * a
  sound.reach = nearestWords(y, T)

  // On a phone the council's two sides are one above the other: the warm part stops where the cold one starts.
  const near = (vh - council.docTop + y) / vh
  sound.zone = install.docTop - y < vh * 1.3
    ? { top: install.docTop - y, bottom: install.docTop + install.h - y, edge: 3, warm: 1 }
    : phone || reduced
      ? { top: council.docTop - y, bottom: (phone ? against.docTop : council.docTop + council.h) - y, edge: phone ? 2 : 0.5, warm: 1 }
      : { top: -vh, bottom: council.docTop + council.h - y, edge: mix(-0.15, 0.5, soft(near / 0.3)), warm: soft(near / 0.22) }
}
const state = { T: 0, Texact: 0, feed: 0, scrollY: 0, pointer: { x: 0, y: 0 }, footK: 0 }
const pointer = { x: 0, y: 0 }
let smoothT = 0
let footK = 0
let scrolled = scrollY > 2
let lastTime = 0
let lastY = scrollY
let raf = 0
let dirty = true
let idleSince = performance.now()
const REST = 45000 // ms without a sign of life, after which the waves come to rest: a page left open must not cost a battery
let slowFrames = 0
let lowered = false
let revealed = false
let lastStruck = 0

function kick() {
  dirty = true
  if (!raf && !document.hidden) raf = requestAnimationFrame(tick)
}

function targets() {
  const y = scrollY
  const vh = geom.vh
  const ms = geom.markSlot.docTop - y
  const footVisible = ms < vh * 1.05 && ms + geom.markSlot.h > -40
  const footTarget = footVisible ? Math.min(1, Math.max(0, (vh * 0.82 - ms) / (vh * 0.5))) : 0
  return { y, Texact: storyT(y), footVisible, footTarget }
}

function tick(now: number) {
  raf = 0
  const dt = lastTime ? Math.min(0.25, (now - lastTime) / 1000) : 1 / 60
  lastTime = now
  const g = targets()
  if (g.y > 2) scrolled = true
  const awake = 1 - soft((now - idleSince - REST) / 3000)
  // The tape keeps unrolling while the page rests at the top.
  let feeding = false
  if (!scrolled && moves() && world && awake > 0) {
    state.feed += dt * 0.9 * awake
    feeding = true
  }
  const gone = g.y - lastY
  if (Math.abs(gone) > 1) html.classList.toggle('upward', gone < 0 || gone > 2 * geom.vh)
  const a = 1 - Math.exp(-6.5 * dt)
  const goal = reduced ? stillT(g.Texact) : g.Texact
  const prevT = smoothT
  // a jump by link goes straight there: it does not play the story it skips
  smoothT = reduced || Math.abs(gone) > 2 * geom.vh ? goal : smoothT + (goal - smoothT) * a
  if (Math.abs(smoothT - goal) < 0.0004) smoothT = goal
  const prevFoot = footK
  // the hero leans towards the pointer, with the same delay as everything else
  for (const axis of ['x', 'y'] as const) state.pointer[axis] += (pointer[axis] - state.pointer[axis]) * a
  footK = reduced || Math.abs(gone) > 2 * geom.vh ? g.footTarget : footK + (g.footTarget - footK) * a
  if (Math.abs(footK - g.footTarget) < 0.0005) footK = g.footTarget

  storyDom(smoothT)

  // The canvas shows for the story until the prompt docks, then for the footer mark.
  const sheetTop = geom.sheet.docTop - g.y
  const docked = sheetTop <= geom.F + 0.5
  const waiting = !docked && html.classList.contains('has3d')
  sheet.classList.toggle('wait', waiting)
  promptSection.classList.toggle('wait', waiting)
  const fade = docked ? Math.min(1, (geom.F - sheetTop) / (geom.vh * 0.18)) : 0
  const alpha = Math.max(1 - fade, g.footVisible ? 1 : 0)
  if (world) {
    canvas.style.opacity = revealed ? String(alpha) : '0'
    ghost.style.opacity = smoothT > 4.3 && !docked ? '1' : '0'
  }

  const moving = smoothT !== prevT || footK !== prevFoot || feeding
  if (world && (dirty || moving) && alpha > 0.001) {
    state.T = smoothT
    state.Texact = g.Texact
    state.scrollY = g.y
    state.footK = footK
    const start = performance.now()
    const out = world.frame(state)
    world.render()
    governor(performance.now() - start)
    if (out.struck >= 0) struckShare = out.struck / out.cuts
    placeCallouts(out)
    ghostFrame(out.dockTop)
    for (const el of markCalls) el.classList.toggle('on', !!out.markOn)
  }
  // labels follow the tape; once the prompt has landed there is no tape left to follow
  callouts.style.visibility = docked ? 'hidden' : ''
  hudStruck.textContent = smoothT >= 2 && smoothT < 3.05 ? fill(t.struckCount, { n: lastStruck }) : ''

  let sounding = false
  if (voice) {
    if (openedAt) sound.front = openedAt === Infinity ? 0 : Math.min(9, ((now - openedAt) / 1000) * FIRST_WAVE)
    // the box and the logo scroll away with the page, and so do the waves that left them
    const moved = smoothT < 5 ? 0 : g.y - lastY
    if (speaker !== 'note') sound.y -= moved
    if (openedAt !== Infinity) listen(smoothT, g.y, dt)
    const live = moves() && awake > 0
    sounding = voice.draw(sound, live ? dt * turn * awake : 0, live ? Math.abs(g.y - lastY) * turn : 0, moved) && live
    if (live && g.y < geom.vh * 0.6) {
      for (const letter of letters) {
        const weight = 560 + 8 * Math.round(38 * Math.min(1, 2.6 * voice.loudAt(sound, letter.x, letter.y - g.y)))
        if (weight !== letter.weight) letter.el.style.fontWeight = String((letter.weight = weight))
      }
    }
  }
  // the logo in the corner is dark on the warm grounds
  const { zone } = sound
  const at = (section: { docTop: number; h: number }) => g.y + 38 > section.docTop && g.y + 38 < section.docTop + section.h
  html.classList.toggle('on-warm', voice ? zone.warm > 0.5 && zone.edge > 0.04 && zone.top < 38 && zone.bottom > 38 : at(geom.council) || at(geom.install))
  lastY = g.y
  dirty = false
  if (moving || feeding || sounding) raf = requestAnimationFrame(tick)
}

interface Point {
  x: number
  y: number
  on: number
}

function placeCallouts(out: { callouts: (Point & { i: number })[]; check: Point | null; struck: number }) {
  const shown = new Set<HTMLElement>()
  for (const c of out.callouts) {
    const el = factEls[c.i]
    if (!el) continue
    shown.add(el)
    el.style.transform = `translate(${c.x.toFixed(1)}px, ${c.y.toFixed(1)}px)`
    el.style.setProperty('--h', phone ? '34px' : '46px')
    el.classList.toggle('on', c.on > 0.5)
  }
  for (const el of factEls) if (!shown.has(el)) el.classList.remove('on')
  if (out.check && out.check.on > 0.01) {
    checkEl.style.transform = `translate(${out.check.x.toFixed(1)}px, ${out.check.y.toFixed(1)}px)`
    checkEl.style.setProperty('--h', '30px')
    checkEl.classList.toggle('on', out.check.on > 0.5)
  } else checkEl.classList.remove('on')
  if (out.struck >= 0) lastStruck = out.struck
}

function ghostFrame(top: number | undefined) {
  if (top === undefined) return
  ghost.style.transform = `translate(${geom.sheet.left}px, ${top}px)`
  ghost.style.width = `${geom.sheet.width}px`
  ghost.style.height = `${geom.sheet.height}px`
}

// Lower the pixel ratio once if frames stay slow.
function governor(ms: number) {
  if (lowered || !world) return
  slowFrames = ms > 20 ? slowFrames + 1 : Math.max(0, slowFrames - 1)
  if (slowFrames > 30) {
    lowered = true
    world.setDpr(1)
  }
}

addEventListener('scroll', kick, { passive: true })
for (const type of ['scroll', 'pointermove', 'pointerdown', 'keydown']) {
  addEventListener(
    type,
    () => {
      idleSince = performance.now()
      if (!raf && moves()) kick()
    },
    { passive: true },
  )
}
addEventListener(
  'pointermove',
  (event) => {
    if (phone || scrolled || reduced) return
    pointer.x = (event.clientX / innerWidth - 0.5) * 2
    pointer.y = (event.clientY / innerHeight - 0.5) * 2
    kick()
  },
  { passive: true },
)
let lastWidth = innerWidth
addEventListener('resize', () => {
  phone = phoneQuery.matches
  if (innerWidth !== lastWidth) renderStrips()
  lastWidth = innerWidth
  measure()
  underline()
  voice?.resize()
  world?.layout(worldLayout())
  kick()
})
// A tab chosen, a taller box, a late font: what is below moves without the window changing.
new ResizeObserver(() => {
  measure()
  world?.layout(worldLayout())
  kick()
}).observe($('main'))
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    cancelAnimationFrame(raf)
    raf = 0
    lastTime = 0
  } else kick()
})
reducedQuery.addEventListener('change', (event) => {
  reduced = event.matches
  offerHush()
  dispatchEvent(new Event('resize')) // the story gets shorter or longer: measure it again
})

function worldLayout() {
  const { vw, vh, stripPx, stripFont, lines } = geom
  return { vw, vh, stripPx, stripFont, sheet: geom.sheet, lines, markSlot: geom.markSlot, frameTop: geom.F }
}

// The 3D tape, when the device can take it.

function webglOk(): boolean {
  if ((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData) return false
  try {
    return !!document.createElement('canvas').getContext('webgl2')
  } catch {
    return false
  }
}

// Without WebGL, the hero shows a still of the tape instead.
function fallback() {
  html.classList.remove('has3d')
  html.classList.add('no3d')
  world = null
  canvas.remove()
  const still = $('.hero-still')
  const img = $<HTMLImageElement>('img', still)
  img.addEventListener('load', () => (still.hidden = false), { once: true })
  img.addEventListener('error', () => still.remove(), { once: true })
  for (const source of all<HTMLSourceElement>('source', still)) source.srcset = source.dataset.srcset!
  img.src = img.dataset.src!
  measure()
  lastStep = -1 // every title is on the page now
  kick()
}

// The opening. index.html draws the logo while the page loads. Once the logo is whole and the tape is ready, the voice leaves
// Koe's bar: what is on the first screen shows as the first wave reaches it, while the logo glides to its place.

const FIRST_WAVE = 1.5 // screen heights a second
// ms from the start of the visit, less for who comes back from the docs: past that the page opens anyway, and the tape joins in when it can
const PATIENCE = html.classList.contains('crossing') ? 1400 : 2500
let openedAt = 0 // 0: no opening, Infinity: the logo is waiting
const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

// The logo's own drawing, for whoever has heavy work to do: a still logo hides it. Cut short by a scroll, it is over too.
const drawn = Promise.allSettled(all('.intro div').flatMap((el) => el.getAnimations()).map((one) => one.finished))

async function openPage(tape: Promise<unknown>) {
  const intro = $('.intro')
  // Not when the page comes back further down, nor when the styles gave up waiting for this code (index.html).
  if (html.classList.contains('crossing') && location.hash) return arrive() // from the docs, straight to a section
  if (!html.classList.contains('opening') || scrollY > 100 || performance.now() > 3800) {
    html.classList.remove('opening')
    return intro.remove()
  }
  openedAt = Infinity
  const from = intro.getBoundingClientRect()
  const [x, y] = [from.left + from.width / 2, from.top + from.height / 2] // the middle of the bar
  const halfW = (from.width * 220) / 724
  Object.assign(sound, { x, y, halfW, carry: 1.6 })
  kick()
  const listening = new AbortController()
  const hurry = new Promise<void>((resolve) => {
    for (const type of ['keydown', 'pointerdown', 'wheel', 'touchstart']) addEventListener(type, () => resolve(), { passive: true, signal: listening.signal })
  })
  // A long wait is heard: the bar hums.
  const hum = setInterval(() => {
    voice?.say(x, y, halfW, 0, 0.6)
    kick()
  }, 1000)
  await Promise.race([drawn, hurry]) // the logo is always whole first
  await Promise.race([Promise.all([voiceReady, tape]), wait(PATIENCE - performance.now()), hurry])
  clearInterval(hum)
  if ($('.cover').getAnimations().some((one) => one.playState === 'finished')) {
    // too late: the page has already shown by itself (index.html)
    html.classList.remove('opening')
    intro.remove()
    openedAt = 0
    sound.front = 9
    listening.abort()
    return kick()
  }

  const OUT = 'cubic-bezier(0.23, 1, 0.32, 1)'
  const mark = $('.brand .mark')
  const to = mark.getBoundingClientRect()
  const shows: Animation[] = []
  html.classList.remove('opening')
  if (reduced || !voice) {
    intro.remove()
    openedAt = 0
    sound.front = 9
    for (const el of [$('.top'), $('.hero')]) el.animate({ opacity: [0, 1] }, { duration: 200 })
    return kick()
  }
  voice.calm()
  openedAt = performance.now()
  intro.style.display = 'block'
  const reached = (el: Element) => {
    const r = el.getBoundingClientRect()
    return (Math.hypot(r.left + r.width / 2 - x, r.top + r.height / 2 - y) / innerHeight / FIRST_WAVE) * 1000
  }
  const show = (el: Element, frames: Keyframe[], duration = 700, delay = reached(el)) => {
    shows.push(el.animate(frames, { duration, delay, easing: OUT, fill: 'backwards' }))
  }
  const rise = [{ opacity: 0, translate: '0 14px' }, { opacity: 1, translate: '0 0' }]
  // speech swells in letter by letter, the frame is written in one clean stroke
  for (const { el } of letters) show(el, [{ opacity: 0, fontWeight: 300 }, { opacity: 1, fontWeight: 800, offset: 0.4 }, { opacity: 1, fontWeight: 560 }], 900)
  show($('h1 .frame'), [{ clipPath: 'inset(-10% 100% -20% 0)' }, { clipPath: 'inset(-10% 0 -20% 0)' }], 1000, Math.max(...letters.map(({ el }) => reached(el))))
  for (const el of all('.brand > span, .corner a, .hero-foot > .lede, .hero-foot .actions > *, .hero-hud, .hush')) show(el, rise)
  show(canvas, [{ opacity: 0 }, { opacity: 1 }], 900, 420) // once the logo has left its place
  const flight = { duration: 760, easing: 'cubic-bezier(0.77, 0, 0.175, 1)' }
  mark.animate({ opacity: [0, 0] }, flight)
  const glide = intro.animate(
    { transform: ['none', `translate(${to.left + to.width / 2 - x}px, ${to.top + to.height / 2 - y}px) scale(${to.width / from.width})`] },
    { ...flight, fill: 'forwards' },
  )
  void glide.finished.then(() => intro.remove())
  // Any key, click or scroll ends it at once.
  void hurry.then(() => [glide, ...shows].forEach((one) => one.finish()))
  kick()
  await Promise.allSettled(shows.map((one) => one.finished))
  listening.abort()
}

measure()
smoothT = storyT(scrollY)
let tapeReady = () => {}
const tape = new Promise<void>((resolve) => (tapeReady = resolve))
if (webglOk()) {
  html.classList.add('has3d')
  const code = Promise.all([import('./scene/world.js'), import('./scene/text.js')])
  const fonts = code.then(([, { loadCanvasFonts }]) => loadCanvasFonts())
  const start = async () => {
    try {
      const [{ createWorld }] = await code
      await fonts
      await document.fonts.ready
      renderStrips()
      measure()
      const copy = { monologue: t.monologue, facts: facts[lang], answer: t.answer, fixed: t.fixed }
      const made = await createWorld({ canvas, copy, phone, reduced })
      made.layout(worldLayout())
      canvas.addEventListener('webglcontextlost', (event) => {
        event.preventDefault()
        fallback()
      })
      smoothT = reduced ? stillT(storyT(scrollY)) : storyT(scrollY)
      // Nothing is drawn before its shaders are built: a picture asked for too early stops the page while it waits for them.
      made.frame({ ...state, T: smoothT, Texact: smoothT, scrollY })
      await made.warm(drawn)
      world = made
      dirty = true
      if (openedAt !== Infinity) canvas.style.transition = 'opacity .6s ease'
      revealed = true
      tapeReady()
      kick()
      setTimeout(() => (canvas.style.transition = ''), 700)
    } catch (error) {
      console.error(error)
      fallback()
      tapeReady()
    }
  }
  void start()
} else {
  fallback()
  tapeReady()
}
void openPage(tape)
kick()
