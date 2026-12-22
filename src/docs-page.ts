// What a page of the docs does once open: the voice behind it, the search, the copy buttons, and the section being read.
import './style.css'
import './docs.css'
import './docs-search'
import { arrive } from './crossing'
import { copy } from './lib/copy'
import { createVoice, type VoiceState } from './scene/voice'

const html = document.documentElement
if (html.classList.contains('crossing')) void arrive()

// On the home page the voice ends up as straight, quiet lines once Koe has done its work. The docs start from there:
// each line is a word of this page's introduction, and only your scroll moves them.
const canvas = document.querySelector<HTMLCanvasElement>('.voice')!
try {
  const phone = matchMedia('(max-width: 760px)').matches
  const voice = createVoice(canvas, `${document.querySelector('h1')!.textContent}. ${document.querySelector('.docs-lede')!.textContent}`, phone)
  const lines = (): VoiceState => ({
    x: innerWidth / 2, y: innerHeight, halfW: 0, halfH: 0, level: 0.75, carry: 2.4, away: 30, calm: 1, reach: 99, front: 9,
    zone: { top: 1e5, bottom: 1e5, edge: 2, warm: 0 },
  })
  const still = matchMedia('(prefers-reduced-motion: reduce)')
  let lastY = scrollY
  let queued = false
  const draw = () => {
    queued = false
    const moved = Math.abs(scrollY - lastY)
    lastY = scrollY
    voice.draw(lines(), still.matches ? 0 : Math.min(0.1, moved / 1500), still.matches ? 0 : moved)
  }
  const ask = () => {
    if (!queued) requestAnimationFrame(draw)
    queued = true
  }
  void voice.ready.then(() => {
    draw()
    html.classList.add('speaks')
    addEventListener('scroll', ask, { passive: true })
    addEventListener('resize', () => {
      voice.resize()
      ask()
    })
  }, console.warn)
  canvas.addEventListener('webglcontextlost', () => html.classList.remove('speaks'))
} catch (error) {
  console.warn(error) // the page keeps its plain night
}

for (const button of document.querySelectorAll<HTMLButtonElement>('.code button')) {
  const label = button.textContent!
  button.hidden = false
  button.addEventListener('click', async () => {
    if (!(await copy(button.previousElementSibling!.textContent!))) return
    button.textContent = button.dataset.copied!
    setTimeout(() => (button.textContent = label), 1600)
  })
}

// The section being read: the last one whose title has reached the top of the screen, or the last of all at the foot of the page.
const marks = [...document.querySelectorAll<HTMLAnchorElement>('.toc a')]
const sections = marks.map((one) => document.getElementById(one.hash.slice(1))!)
if (marks.length) {
  const mark = () => {
    const end = scrollY > 0 && scrollY + innerHeight >= html.scrollHeight - 2
    const at = end ? sections.length - 1 : sections.findLastIndex((section) => section.getBoundingClientRect().top < 60)
    marks.forEach((one, i) => (i === at ? one.setAttribute('aria-current', 'true') : one.removeAttribute('aria-current')))
  }
  addEventListener('scroll', mark, { passive: true })
  mark()
}

// The menu of the pages is open where it has a column of its own, folded above the page elsewhere.
const menu = document.querySelector('details')
const wide = matchMedia('(min-width: 1080px)')
const fold = () => menu?.toggleAttribute('open', wide.matches)
wide.addEventListener('change', fold)
fold()
