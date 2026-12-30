import { readFileSync, existsSync } from 'node:fs'
import { validate } from '../src/lib/episodes.js'

const episodes = JSON.parse(readFileSync(new URL('../src/data/episodes.json', import.meta.url)))
const errors = validate(episodes)
for (const e of episodes) {
  const files = [...(e.drawings ?? []).map((d) => d.file), e.starterDrawing, e.audio?.file].filter(Boolean)
  for (const f of files) if (!existsSync(new URL(`../public/${f}`, import.meta.url))) errors.push(`missing file public/${f}`)
}
if (errors.length) {
  console.error(errors.join('\n'))
  process.exit(1)
}
console.log(`${episodes.length} episodes OK`)
