import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { COLORS, loudness, ramp } from './voice'

describe('loudness', () => {
  it('says one bump a word, the long words louder than the short ones', () => {
    const sound = loudness('un prompt', 1000)
    const starts = [...sound].filter((v, i) => v > 0 && !sound[i - 1]).length
    expect(starts).toBe(2)
    expect(Math.max(...sound.slice(500))).toBeGreaterThan(2 * Math.max(...sound.slice(0, 300)))
  })
})

describe('ramp', () => {
  it('starts on the page’s own ground, so the picture and the page never show a seam', () => {
    const [r, g, b] = ramp()
    const ground = `#${[r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('')}`
    expect(ground).toBe(COLORS[0][1])
    expect(readFileSync('src/style.css', 'utf8')).toContain(`--nuit: ${ground};`)
    expect(readFileSync('index.html', 'utf8').toLowerCase()).toContain(`name="theme-color" content="${ground}"`)
  })
})
