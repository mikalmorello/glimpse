# Glimpse (working name)

A story describes one distinct thing (a creature, a house, a monster truck), in rhythm and rhyme where possible. Children draw it as they listen, then see how others pictured it.
YouTube series and podcast from one narration track, with a page per episode.

**Rename it:** change `name` in `site.config.json` (site title, header and podcast feed).
The GitHub repo can also be renamed in its settings; the site's address is read at deploy time.

## Run it
    npm ci
    npm run dev        # local site
    npm test           # rules for episode data and the feed
    npm run build      # checks data, then builds
    npm run build:preview   # a copy that works without a server, for a private preview

## Publishing
`.github/workflows/deploy.yml` deploys to GitHub Pages when run by hand from `main`. On a free GitHub plan,
Pages needs a **public** repo; a private one needs a paid plan, which is the owner's decision.

## Add things
- **Episode:** add an entry to `src/data/episodes.json`.
- **A parent's drawing:** `npm run add-drawing -- forest-creature path/to/picture.jpg --consent --name Sam`
- **Video from the narration:** `npm run make-video -- story.mp3 picture.png out/episode.mp4 drawing1.jpg drawing2.jpg`
  (needs ffmpeg; drawings are optional and fill the end of the audio as the reveal)
- **Podcast:** put the MP3 in `public/audio/`, set the episode's `"audio": {"file": "audio/x.mp3", "bytes": 123}`
  and `podcastFeedBaseUrl` in `site.config.json`. The build writes `feed.xml`.

## Read next
`STATUS.md` (where things stand), `TODO.md`, `docs/`.

Order of work: `docs/roadmap.md`.
