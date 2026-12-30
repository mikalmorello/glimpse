// Pure rules about episode data, shared by the site, the scripts and the tests.
const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/
const YOUTUBE_ID = /^[A-Za-z0-9_-]{11}$/

export function validate(episodes) {
  const errors = []
  const seen = new Set()
  for (const e of episodes) {
    const at = `episode "${e.slug}"`
    if (!SLUG.test(e.slug ?? '')) errors.push(`${at}: slug must be lower-case words joined by hyphens`)
    if (seen.has(e.slug)) errors.push(`${at}: slug is used twice`)
    seen.add(e.slug)
    if (!e.series) errors.push(`${at}: series is missing`)
    if (!e.title) errors.push(`${at}: title is missing`)
    if (e.youtubeId && !YOUTUBE_ID.test(e.youtubeId)) errors.push(`${at}: youtubeId is the 11-character id, not a link`)
    for (const d of e.drawings ?? []) {
      if (!d.file) errors.push(`${at}: a drawing has no file`)
      if (d.consent !== true) errors.push(`${at}: ${d.file} has no recorded parent consent`)
      if (/\s/.test((d.firstName ?? '').trim())) errors.push(`${at}: ${d.file} must use a first name only, or none`)
    }
  }
  return errors
}

export const published = (episodes) => episodes.filter((e) => e.published)
