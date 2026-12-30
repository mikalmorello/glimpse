import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { published } from './src/lib/episodes.js'
import { podcastFeed } from './src/lib/feed.js'

const json = (p) => JSON.parse(readFileSync(new URL(p, import.meta.url)))
const site = json('./site.config.json')

// The deploy workflow fills this in from GitHub Pages, so renaming the repo or
// adding a domain needs no code change.
const preview = Boolean(process.env.PREVIEW)
const base = preview ? './' : `${(process.env.BASE_PATH ?? '').replace(/\/+$/, '')}/`

function siteFiles() {
  let outDir
  return {
    name: 'site-files',
    transformIndexHtml: (html) => html.replace('%SITE_NAME%', site.name.replace(/[<&]/g, '')),
    configResolved: (c) => { outDir = resolve(c.root, c.build.outDir) },
    closeBundle() {
      const episodes = published(json('./src/data/episodes.json'))
      copyFileSync(join(outDir, 'index.html'), join(outDir, '404.html'))
      for (const e of episodes) {
        mkdirSync(join(outDir, 'episodes', e.slug), { recursive: true })
        copyFileSync(join(outDir, 'index.html'), join(outDir, 'episodes', e.slug, 'index.html'))
      }
      const feed = podcastFeed(site, episodes)
      if (feed) writeFileSync(join(outDir, 'feed.xml'), feed)
      writeFileSync(join(outDir, '.nojekyll'), '')
    },
  }
}

export default defineConfig({
  base,
  define: { 'import.meta.env.VITE_PREVIEW': JSON.stringify(preview) },
  plugins: [react(), siteFiles()],
})
