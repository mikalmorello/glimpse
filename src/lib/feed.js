// Podcast feed, built from the same episode data as the site.
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])

// Returns null until there is a public address and at least one episode with audio.
export function podcastFeed(site, episodes) {
  const base = site.podcastFeedBaseUrl.replace(/\/+$/, '')
  const items = episodes.filter((e) => e.published && e.audio)
  if (!base || !items.length) return null
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:itunes="http://www.itunes.com/dtds/podcast-1.0.dtd">
<channel>
<title>${esc(site.name)}</title>
<link>${esc(base)}/</link>
<description>${esc(site.description || site.name)}</description>
<language>en-us</language>
<itunes:explicit>false</itunes:explicit>
${items.map((e) => `<item>
<title>${esc(e.title)}</title>
<guid isPermaLink="false">${esc(e.slug)}</guid>
<link>${esc(`${base}/episodes/${e.slug}/`)}</link>
<enclosure url="${esc(`${base}/${e.audio.file}`)}" length="${Number(e.audio.bytes)}" type="audio/mpeg"/>
</item>`).join('\n')}
</channel>
</rss>
`
}
