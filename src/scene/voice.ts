// The voice: the gradient behind the whole page. Every wave is one word of the dictated note, as wide and as hot as the
// word is long. A wave leaves what is speaking and keeps its shape: Koe's bar, a strip of tape, the box you write in.
// Pushed far away, the same circles flatten into straight lines: that is what Koe does to a note.
// Raw WebGL2, no Three.js: it draws before the tape's code has arrived, so the page can open on it.

// The colours along one strip, from silence to the loudest word. The first one is the page's own ground (--nuit).
export const COLORS: [at: number, hex: string][] = [
  [0, '#0a1424'],
  [0.2, '#133760'],
  [0.4, '#2f6890'],
  [0.5, '#d59a92'],
  [0.58, '#ffdcb2'],
  [0.76, '#ff9152'],
  [0.95, '#ec4a28'],
]
const PULSES = 8
const ROWS = [0, 2, 4, 8, 13, 19, 28, 39] // how much each copy of the note is out of focus, in samples
const SIZE = 4096 // samples of the note
// Graphics drivers build a shorter shader around a setting that is exactly 0, and build it again, for up to a second, the
// day the setting changes. A hair above 0 and there is only ever one.
const NEVER_ZERO = 1e-4
const some = (v: number) => (Math.abs(v) < NEVER_ZERO ? NEVER_ZERO : v)

const FRAG = /* glsl */ `#version 300 es
precision highp float;
precision highp int;
uniform vec2 uRes;
uniform sampler2D uNote; // the note as sound, then the same more and more out of focus, one row each
uniform sampler2D uRamp; // the colours
uniform sampler2D uChance; // 256 by 256 random dots, for the noise
uniform vec4 uFrom; // the middle of what speaks (x, y), how loud, how far it carries
uniform vec4 uBox; // half its width and height, how far away it is pushed, how calm
uniform vec4 uNow; // the note's position, how much of it a screen's height holds, the first wave's distance, seconds
uniform vec4 uZone; // the warm part: its top, its bottom, where it stops on the right, how warm
uniform float uReach; // from what speaks to the nearest words of the page: the waves are cool by then
uniform vec4 uPulse[${PULSES}]; // things said on the page: x, y, age in seconds, strength
uniform vec2 uPulseBox[${PULSES}];
out vec4 color;

// PCG, as in three.js (MIT): whole numbers, so the grain never repeats and is the same on every chip.
float dot8(ivec2 p, uint seed) {
  uint s = (uint(p.x) + uint(p.y) * 8192u + seed * 0x9E3779B9u) * 747796405u + 2891336453u;
  uint w = ((s >> ((s >> 28u) + 4u)) ^ s) * 277803737u;
  return float((w >> 22u) ^ w) / 4294967296.;
}
// One texture read a call, and no derivatives: under Direct3D the shader then builds in a blink instead of a second.
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  return textureLod(uChance, (i + f * f * (3. - 2. * f) + .5) / 256., 0.).r;
}
float around(vec2 p, vec2 middle, vec2 box) { return length(max(abs(p - middle) - box, 0.)); }
// The word that left "from" long enough ago to be here by now. The first ones are the furthest out.
float wave(vec2 p, vec2 from, vec4 box, float carry, float now, float reach) {
  vec2 q = mat2(.8, .6, -.6, .8) * p; // turned, so the noise never lines up with the screen
  float loose = 1. / (1. + .5 * box.z);
  float r = around(p, from + vec2(0., box.z), box.xy) - box.z;
  // shaped like what speaks where it leaves, looser as it travels
  float d = r + loose * smoothstep(0., .7, r) * (.085 * (noise(q * 1.35 + uNow.w * .02) - .5) + .03 * (noise(q * 3.1 - uNow.w * .03) - .5));
  // sharp on one stretch, lost on the next, and softer with distance
  float blur = .5 * loose * smoothstep(.25, .85, noise(q * 1.9 + vec2(3.7, 1.3) + uNow.w * vec2(.013, -.009))) + .22 * smoothstep(.25, carry, d);
  float word = textureLod(uNote, vec2(now - d * uNow.y, (blur * 7. + .5) / 8.), 0.).r * (1. + .7 * blur);
  word *= (1. - smoothstep(uNow.z - .3, uNow.z, d)) * (1. - smoothstep(carry * .3, carry, d));
  // it cools to the darker colours before it reaches the first letter
  word = mix(word, .3 * (1. - exp(-word / .3)), max(box.w, smoothstep(.5 * reach, .88 * reach, r)));
  float late = (r - uNow.z + .06) / (r < uNow.z - .06 ? .16 : .03);
  return max(word, .8 * exp(-late * late - 1.1 * r) * step(uNow.z, 4.)); // the very first wave, while the page opens
}
void main() {
  vec2 p = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y) / uRes.y; // in screen heights, y down
  float wide = uRes.x / uRes.y;
  float silence = .015 + .085 * noise(p * .8 + 4.), f = silence; // an ink wash, never a flat black
  if (uFrom.z > .001) f += uFrom.z * wave(p, uFrom.xy, uBox, uFrom.w, uNow.x, uReach);
  for (int i = 0; i < ${PULSES}; i++) {
    vec4 q = uPulse[i];
    if (q.w < .001) continue;
    float r = around(p, q.xy, uPulseBox[i]), d = r - q.z * .42, tail = .03 + .11 * q.z;
    f += q.w * exp(-1.5 * q.z) * (1. - .75 * smoothstep(.4 * uReach, .8 * uReach, r)) * (d > 0. ? exp(-d * d / .0002) : exp(-d * d / (tail * tail)));
  }
  if (uZone.w > .001) {
    float rough = .10 * (noise(vec2(p.x * 1.9, uNow.w * .06)) - .5) + .035 * (noise(vec2(p.x * 7., 9. + uNow.w * .1)) - .5);
    if (uZone.z > 2.5) rough += wide * (.09 - .64 * (p.x / wide - .5) * (p.x / wide - .5));
    float inside = smoothstep(uZone.x - .09, uZone.x + .09, p.y + rough) * (1. - smoothstep(uZone.y - .09, uZone.y + .09, p.y + rough));
    float thin = min(1., wide); // on an upright screen the two sides have less room for the border between them
    float edge = uZone.z * wide + thin * (.11 * (noise(vec2(p.y * 2.2, uNow.w * .05)) - .5) + .035 * (noise(vec2(p.y * 7., uNow.w * .08)) - .5));
    float side = 1. - smoothstep(-.1 * thin, .1 * thin, uZone.z < 1. ? length(max(vec2(p.x - edge, p.y + rough - uZone.y) + .4, 0.)) - .4 : p.x - edge);
    float mine = wave(p, vec2(-.28 * wide, uZone.x + .75), vec4(0.), 2.6, uNow.x, 99.);
    float theirs = wave(p, vec2(1.28 * wide, uZone.x + 1.1), vec4(0., 0., 0., 1.), 2.6, uNow.x + .37, 99.);
    f = mix(f, mix(silence + theirs, .69 + .27 * mine, side), inside * uZone.w);
  }
  // The grain of a voice: it breaks the border between two colours instead of lying on top of them.
  float grain = .72 * dot8(ivec2(gl_FragCoord.xy), 2u) + .28 * dot8(ivec2(gl_FragCoord.xy) / 2, 3u) - .5;
  color = vec4(textureLod(uRamp, vec2(f + grain * .1, .5), 0.).rgb, 1.);
}`

const VERT = `#version 300 es
void main() { vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2); gl_Position = vec4(p * 2. - 1., 0., 1.); }`

/** The note as sound: one bump a word, sharp when it starts and fading as it goes, a gap where the speaker breathes. */
export function loudness(note: string, size = SIZE): Uint8Array {
  const words = note.trim().split(/\s+/).map((word) => ({ letters: word.replace(/[^\p{L}\d]/gu, '').length, pause: /[.,;:?!]$/.test(word) ? 5 : 1.6 }))
  const total = words.reduce((sum, { letters, pause }) => sum + letters + pause, 0)
  const out = new Uint8Array(size)
  let at = 0
  for (const { letters, pause } of words) {
    const from = (at / total) * size
    const length = ((letters + pause * 0.6) / total) * size
    // little words stay in the dark, the long ones glow
    const loud = letters > 4 ? 0.74 + 0.26 * Math.min(1, (letters - 4) / 5) : 0.1 + 0.075 * letters
    for (let i = Math.ceil(from); i < from + length; i++) {
      const u = (i - from) / length
      out[i % size] = Math.round(255 * loud * Math.min(1, u / 0.16) * (1 - u) ** 0.75)
    }
    at += letters + pause
  }
  return out
}

/** The note, then copies of it more and more out of focus (two running averages each), one row a copy. */
function focus(note: Uint8Array): Uint8Array {
  const n = note.length
  const out = new Uint8Array(n * ROWS.length)
  ROWS.forEach((radius, row) => {
    let line = Float32Array.from(note)
    for (let pass = 0; radius && pass < 2; pass++) {
      const next = new Float32Array(n)
      let sum = 0
      for (let i = -radius; i <= radius; i++) sum += line[(i + n) % n]
      for (let i = 0; i < n; i++) {
        next[i] = sum / (2 * radius + 1)
        sum += line[(i + radius + 1) % n] - line[(i - radius + n) % n]
      }
      line = next
    }
    out.set(line.map(Math.round), row * n)
  })
  return out
}

const linear = (v: number) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)
const encoded = (v: number) => {
  const c = Math.min(1, Math.max(0, v))
  return Math.round(255 * (c <= 0.0031308 ? c * 12.92 : 1.055 * c ** (1 / 2.4) - 0.055))
}
function oklab(hex: string): number[] {
  const [r, g, b] = [1, 3, 5].map((i) => linear(parseInt(hex.slice(i, i + 2), 16) / 255))
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b)
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b)
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b)
  return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s]
}

/** The colours as one line of pixels, mixed in OKLab, so night meets fire through light and not through grey. */
export function ramp(n = 512): Uint8Array {
  const lab = COLORS.map(([, hex]) => oklab(hex))
  const out = new Uint8Array(n * 4)
  for (let i = 0; i < n; i++) {
    const x = i / (n - 1)
    let k = 1
    while (k < COLORS.length - 1 && x > COLORS[k][0]) k++
    const t = Math.min(1, (x - COLORS[k - 1][0]) / (COLORS[k][0] - COLORS[k - 1][0]))
    const [L, a, b] = lab[k - 1].map((v, j) => v + (lab[k][j] - v) * t)
    const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3
    const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3
    const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3
    out.set([encoded(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s), encoded(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s), encoded(-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s), 255], i * 4)
  }
  return out
}

/** What the page asks of the voice. Places and sizes are in CSS pixels on the screen. */
export interface VoiceState {
  /** the middle of what speaks, and half its width and height: 0 is a mouth */
  x: number
  y: number
  halfW: number
  halfH: number
  /** 0 is silence, 1 the full voice */
  level: number
  /** how far the waves carry, in screen heights */
  carry: number
  /** how far down the voice is pushed, in screen heights: from 20 or so its circles are straight lines */
  away: number
  /** 1 keeps every wave in the dark colours */
  calm: number
  /** from what speaks to the nearest words, in screen heights: the waves are cool by then */
  reach: number
  /** the first wave's distance while the page opens, in screen heights */
  front: number
  /** the warm part of the page, in pixels from the top of the screen, and where it stops on the right (0 to 1; 2 is never) */
  zone: { top: number; bottom: number; edge: number; warm: number }
}

export type Voice = ReturnType<typeof createVoice>

/** Throws when the browser has no WebGL2: the page then keeps its plain CSS backgrounds. */
export function createVoice(canvas: HTMLCanvasElement, note: string, phone: boolean) {
  const gl = canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'low-power' })
  if (!gl) throw new Error('no WebGL2')
  const span = phone ? 0.055 : 0.03 // how much of the note one screen height holds: four words on a computer, seven on a phone
  const strip = ramp()
  gl.clearColor(strip[0] / 255, strip[1] / 255, strip[2] / 255, 1)

  const program = gl.createProgram()
  for (const [type, source] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]] as const) {
    const shader = gl.createShader(type)!
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
  }
  gl.linkProgram(program)

  const heard = loudness(note)
  const chance = Uint8Array.from({ length: 65536 }, (_, i) => (Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1) * 256)
  gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1)
  const textures: [name: string, wrapS: number, wrapT: number, format: number, w: number, h: number, data: Uint8Array][] = [
    ['uNote', gl.REPEAT, gl.CLAMP_TO_EDGE, gl.RED, SIZE, ROWS.length, focus(heard)],
    ['uRamp', gl.CLAMP_TO_EDGE, gl.CLAMP_TO_EDGE, gl.RGBA, 512, 1, strip],
    ['uChance', gl.REPEAT, gl.REPEAT, gl.RED, 256, 256, chance],
  ]
  textures.forEach(([, wrapS, wrapT, format, w, h, data], unit) => {
    gl.activeTexture(gl.TEXTURE0 + unit)
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture())
    gl.texImage2D(gl.TEXTURE_2D, 0, format === gl.RED ? gl.R8 : gl.RGBA8, w, h, 0, format, gl.UNSIGNED_BYTE, data)
    for (const [key, value] of [[gl.TEXTURE_WRAP_S, wrapS], [gl.TEXTURE_WRAP_T, wrapT], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, key, value)
  })

  // Asked for its result, a shader still being built stops the whole page: ask whether it is done instead, now and then.
  const parallel = gl.getExtension('KHR_parallel_shader_compile')
  let at: Record<string, WebGLUniformLocation | null> | null = null
  const ready = (async () => {
    while (parallel && !gl.getProgramParameter(program, parallel.COMPLETION_STATUS_KHR)) await new Promise((resolve) => setTimeout(resolve, 16))
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program) || 'the voice does not link')
    gl.useProgram(program)
    textures.forEach(([name], unit) => gl.uniform1i(gl.getUniformLocation(program, name), unit))
    at = Object.fromEntries(['uRes', 'uFrom', 'uBox', 'uNow', 'uZone', 'uReach', 'uPulse', 'uPulseBox'].map((name) => [name, gl.getUniformLocation(program, name)]))
  })()

  // A soft picture needs no more pixels than the screen shows, and never more than four million; the grain is meant to be seen.
  const ratio = Math.min(devicePixelRatio, phone ? 2 : 1.25)
  const pulses = new Float32Array(PULSES * 4).fill(NEVER_ZERO)
  const boxes = new Float32Array(PULSES * 2).fill(NEVER_ZERO)
  let nextPulse = 0
  let said = 0.352 // where the example's words show every colour
  let seconds = 0

  function resize() {
    const fit = Math.min(ratio, Math.sqrt(4e6 / (innerWidth * innerHeight)))
    canvas.width = Math.round(innerWidth * fit)
    canvas.height = Math.round(innerHeight * fit)
    gl!.clear(gl!.COLOR_BUFFER_BIT)
  }
  resize()

  return {
    /** Settles once the first picture can be drawn; fails when the browser cannot build it. */
    ready,
    resize,
    /** How loud the wave passing this place is, 0 to 1. */
    loudAt(state: VoiceState, x: number, y: number): number {
      const h = innerHeight
      const d = Math.hypot(Math.max(0, Math.abs(x - state.x) - state.halfW), Math.max(0, Math.abs(y - state.y - state.away * h) - state.halfH)) / h - state.away
      const word = heard[Math.floor((((said - d * span) % 1) + 1) % 1 * SIZE)] / 255
      return d < state.front ? word * state.level * Math.max(0, 1 - d / state.carry) : 0
    },
    /** Forgets the single waves still on their way. */
    calm() {
      pulses.fill(NEVER_ZERO)
    },
    /** Something is said here: a single wave leaves it, in its shape. */
    say(x: number, y: number, halfW = 0, halfH = 0, strength = 0.8) {
      const h = innerHeight
      pulses.set([x / h, y / h, NEVER_ZERO, strength], nextPulse * 4)
      boxes.set([some(halfW / h), some(halfH / h)], nextPulse * 2)
      nextPulse = (nextPulse + 1) % PULSES
    },
    /** Moves the voice on by dt seconds, plus what the scroll makes it say, and draws it. The single waves go up with the
     *  page, by "moved" pixels. Returns whether it is still moving. */
    draw(state: VoiceState, dt: number, scrolled = 0, moved = 0): boolean {
      if (!at) return true
      const h = innerHeight
      seconds += Math.abs(dt)
      // a hard scroll makes it talk faster, never more than three words a second
      const step = dt * 0.0062 + scrolled * 0.000006
      said += Math.sign(step) * Math.min(Math.abs(step), Math.abs(dt) * 0.0194)
      let ringing = false
      if (!dt) pulses.fill(NEVER_ZERO) // when time stands still, a wave would stay on the screen for ever
      for (let i = 0; i < PULSES; i++) {
        if (pulses[i * 4 + 3] <= NEVER_ZERO) continue
        pulses[i * 4 + 1] -= moved / h
        pulses[i * 4 + 2] += Math.abs(dt)
        if (pulses[i * 4 + 2] > 3) pulses[i * 4 + 3] = NEVER_ZERO
        else ringing = true
      }
      const { zone } = state
      const warm = zone.bottom > -0.2 * h && zone.top < 1.2 * h ? zone.warm : 0
      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.uniform2f(at.uRes, canvas.width, canvas.height)
      gl.uniform4f(at.uFrom, state.x / h, state.y / h, some(state.level), state.carry)
      gl.uniform4f(at.uBox, some(state.halfW / h), some(state.halfH / h), some(state.away), some(state.calm))
      gl.uniform4f(at.uNow, said, span + (0.055 - span) * (1 - 1 / (1 + state.away / 2)), some(state.front), seconds)
      gl.uniform4f(at.uZone, zone.top / h, zone.bottom / h, zone.edge, some(warm))
      gl.uniform1f(at.uReach, state.reach)
      gl.uniform4fv(at.uPulse, pulses)
      gl.uniform2fv(at.uPulseBox, boxes)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
      return ringing || state.level > 0.001 || warm > 0
    },
  }
}
