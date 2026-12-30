// Add a drawing a parent sent in. Re-saving the picture drops its location and camera data.
// npm run add-drawing -- <episode-slug> <image> --consent [--name Sam]
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { randomUUID } from 'node:crypto'
import { parseArgs } from 'node:util'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'
import { validate } from '../src/lib/episodes.js'

const root = new URL('../', import.meta.url)
const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: { consent: { type: 'boolean' }, name: { type: 'string', default: '' } },
})
const [slug, image] = positionals
const fail = (m) => { console.error(m); process.exit(1) }
if (!slug || !image) fail('Usage: npm run add-drawing -- <episode-slug> <image> --consent [--name Sam]')
if (!values.consent) fail('Add --consent only after a parent has agreed to publish this drawing.')

const dataUrl = new URL('src/data/episodes.json', root)
const episodes = JSON.parse(readFileSync(dataUrl))
const episode = episodes.find((e) => e.slug === slug) ?? fail(`No episode "${slug}"`)
const file = `drawings/${slug}/${randomUUID()}.jpg`
episode.drawings.push({ file, firstName: values.name.trim(), consent: true })
const errors = validate(episodes)
if (errors.length) fail(errors.join('\n'))

mkdirSync(new URL(`public/drawings/${slug}/`, root), { recursive: true })
// rotate() applies the camera's orientation first; sharp writes no metadata unless asked to.
await sharp(image).rotate().resize(1600, 1600, { fit: 'inside', withoutEnlargement: true })
  .jpeg({ quality: 85 }).toFile(fileURLToPath(new URL(`public/${file}`, root)))
writeFileSync(dataUrl, JSON.stringify(episodes, null, 2) + '\n')
console.log(`Added public/${file}. Look at the picture for names or faces before committing.`)
