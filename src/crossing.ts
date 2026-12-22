// Between the home page and the docs the voice goes back into the logo, and leaves it again on the other page. The logo
// waits in the middle meanwhile (src/opening.html), so one page never stops for the other to load.
import { createVoice } from './scene/voice'

const html = document.documentElement
const intro = document.querySelector<HTMLElement>('.intro')!
const cover = document.querySelector<HTMLElement>('.cover')!
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const MOVE = 'cubic-bezier(0.77, 0, 0.175, 1)'
const FLIGHT = 620 // ms, the logo between its place in the header and the middle of the screen
const BEHIND = 0.42 // screen heights between the wave and the page it uncovers
const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms))
const smooth = (t: number) => t * t * (3 - 2 * t)

/** A night over the page, with the page in its hole and one wave of the voice around it. */
function makeNight() {
  const canvas = document.createElement('canvas')
  canvas.className = 'night'
  canvas.setAttribute('aria-hidden', 'true')
  const voice = createVoice(canvas, document.querySelector('h1')!.textContent!, matchMedia('(max-width: 760px)').matches)
  /** Draws the wave at this distance from the logo, in screen heights. */
  const show = (front: number, dt: number) => {
    canvas.style.setProperty('--middle', `${html.clientWidth / 2}px`) // of the page, without its scrollbar, like the logo
    canvas.style.setProperty('--hole', `${Math.max(0, front - BEHIND) * innerHeight}px`)
    const halfW = (Math.min(0.38 * Math.min(innerWidth, innerHeight), 300) * 220) / 724
    voice.draw({ x: html.clientWidth / 2, y: innerHeight / 2, halfW, halfH: 0, level: 1, carry: 1.6, away: 0, calm: 0, reach: 99, front, zone: { top: 1e5, bottom: 1e5, edge: 2, warm: 0 } }, dt)
  }
  return {
    ready: voice.ready,
    put(front: number) {
      voice.resize() // the window may have changed since it was made
      show(front, 0)
      document.body.append(canvas)
    },
    /** Moves the wave from one distance to another, unless a newer move takes over. */
    sweep: (from: number, to: number, ms: number) =>
      new Promise<void>((resolve) => {
        const mine = ++sweeps
        const start = performance.now()
        let last = start
        const step = (now: number) => {
          if (mine !== sweeps) return resolve()
          const t = Math.min(1, Math.max(0, now - start) / ms)
          show(from + (to - from) * smooth(t), Math.max(0, now - last) / 1000)
          last = now
          if (t < 1) requestAnimationFrame(step)
          else resolve()
        }
        step(start)
      }),
    /** To and from the plain night both pages start with: the voice's own is a little lighter. */
    fade: (to: 0 | 1) => canvas.animate({ opacity: [1 - to, to] }, { duration: 160, fill: 'forwards' }),
    remove() {
      canvas.remove()
      canvas.getContext('webgl2')?.getExtension('WEBGL_lose_context')?.loseContext()
    },
  }
}
type Night = ReturnType<typeof makeNight>

/** Far enough for the whole screen to be in the hole. */
const beyond = () => Math.hypot(innerWidth, innerHeight) / 2 / innerHeight + BEHIND + 0.16

let night: Promise<Night | null> | undefined
/** Null without WebGL2: a plain night then takes its place. */
const getNight = () =>
  (night ??= (async () => {
    try {
      const made = makeNight()
      await made.ready
      return made
    } catch (error) {
      console.warn(error)
      return null
    }
  })())

/** The logo's place in the header, as a move from the middle of the screen; null when the header is out of sight. */
function place() {
  const mark = document.querySelector('.brand .mark')!
  const to = mark.getBoundingClientRect()
  if (to.bottom < 0 || to.top > innerHeight) return null
  const width = intro.offsetWidth
  return { mark, move: `translate(${to.left + to.width / 2 - html.clientWidth / 2}px, ${to.top + to.height / 2 - innerHeight / 2}px) scale(${to.width / width})` }
}

let running: Animation[] = []
let homing = false
let sweeps = 0
let leaving = false
let giveUp: ReturnType<typeof setTimeout> | undefined
function animate(el: Element, frames: Keyframe[], duration = FLIGHT) {
  const one = el.animate(frames, { duration, easing: MOVE, fill: 'both' })
  running.push(one)
  return one.finished
}
function clear() {
  if (leaving) return // the logo and the night are already at work for the way out
  running.forEach((one) => one.cancel())
  running = []
  intro.remove()
  html.classList.remove('opening', 'crossing')
  void night?.then((made) => made?.remove())
  night = undefined
}

/** The page shows itself from the logo out, when the other one left the logo there. */
export async function arrive() {
  const made = await Promise.race([Promise.all([getNight(), document.fonts.ready]).then(([one]) => one), wait(1500)])
  // Too late: the page has already shown by itself (src/opening.html), and may be being read.
  if (cover.getAnimations().some((one) => one.playState === 'finished')) return clear()
  intro.style.display = 'block'
  if (made) {
    made.put(0)
    await made.fade(1).finished
  }
  html.classList.remove('opening')
  const home = place()
  if (home) void animate(home.mark, [{ opacity: 0 }, { opacity: 0 }])
  const flight = animate(intro, home ? [{ transform: 'none' }, { transform: home.move }] : [{ opacity: 1 }, { opacity: 0, offset: 0.5 }, { opacity: 0 }])
  await Promise.all([flight, made?.sweep(0, beyond(), 900)])
  clear()
}

/** Puts the big logo in the middle of the page, already drawn. */
function raise() {
  running.forEach((one) => one.cancel())
  running = []
  html.classList.add('crossing')
  intro.getAnimations().forEach((one) => one.cancel())
  intro.style.display = 'block'
  document.body.append(intro)
}

/** Back to the first screen without running the whole story backwards: the logo rewinds it. It leaves its corner turning
 *  backwards, the voice goes back into it, and it turns on to its place in the header while the first screen opens. */
export async function goHome(jump: () => void) {
  if (leaving || homing) return
  homing = true
  html.classList.add('homing') // its places are measured at rest
  raise()
  const middle = { transform: 'translate(0px, 0px) scale(1)' }
  const from = place()!
  void animate(from.mark, [{ opacity: 0 }, { opacity: 0 }])
  const flight = animate(intro, [{ transform: from.move }, middle], 560)
  // each piece turns around the logo's own middle, so the turn does not bend the flight
  const reel = [...intro.children].map((piece) => {
    const one = piece.animate({ rotate: ['0deg', '-720deg'] }, { duration: 1360, easing: 'cubic-bezier(0.5, 0, 0.3, 1)' })
    running.push(one)
    return one.finished
  })
  const made = await Promise.race([getNight(), wait(250)])
  made?.put(beyond())
  // settled, not all: a link to the docs may take the logo and the wave over
  await Promise.allSettled([flight, made?.sweep(beyond(), 0, 500)])
  if (!leaving) {
    jump()
    html.classList.remove('away')
    await Promise.allSettled([...reel, animate(intro, [middle, { transform: place()!.move }], 720), made?.sweep(0, beyond(), 800)])
  }
  homing = false
  html.classList.remove('homing')
  clear()
}

async function leave(href: string) {
  leaving = true
  raise()
  // the next page starts to load while this one closes
  document.head.append(Object.assign(document.createElement('link'), { rel: 'prefetch', href }))
  const home = place()
  if (home) void animate(home.mark, [{ opacity: 0 }, { opacity: 0 }])
  const flight = animate(intro, home ? [{ transform: home.move }, { transform: 'none' }] : [{ opacity: 0, transform: 'scale(0.7)' }, { opacity: 1, transform: 'none' }])
  const made = await Promise.race([getNight(), wait(250)])
  if (made) {
    made.put(beyond())
    await Promise.all([flight, made.sweep(beyond(), 0, FLIGHT)])
  }
  cover.style.display = 'block'
  if (made) made.fade(0)
  else await Promise.all([flight, cover.animate({ opacity: [0, 1] }, 300).finished])
  location.href = href
  // Still here: the other page did not come, so this one shows again.
  giveUp = setTimeout(stay, 8000)
}
function stay() {
  clearTimeout(giveUp)
  leaving = false
  clear()
  cover.style.display = ''
}
// A step back finds this page as it was left, in the dark.
addEventListener('pageshow', (event) => event.persisted && stay())

const inDocs = (path: string) => /^\/(fr\/)?docs\//.test(path)
const crosses = (target: EventTarget | null) => {
  const link = target instanceof Element ? target.closest<HTMLAnchorElement>('a[href]') : null
  return link && link.origin === location.origin && !link.target && !link.hasAttribute('download') && inDocs(link.pathname) !== inDocs(location.pathname) ? link : null
}
// The night is made ready as soon as a link to the other side is pointed at.
for (const type of ['pointerover', 'pointerdown', 'focusin']) {
  addEventListener(type, (event) => void (!reduced.matches && (crosses(event.target) || (event.target as Element).closest?.('.away .stay')) && getNight()), { passive: true })
}
addEventListener('click', (event) => {
  const link = crosses(event.target)
  if (!link || reduced.matches || event.defaultPrevented || event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
  event.preventDefault()
  if (!leaving) void leave(link.href)
})
