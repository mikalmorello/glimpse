# Status

Updated 2026-12-31.

## Where things stand
| Task | Status | Next step |
| --- | --- | --- |
| Ideas | Recorded | `docs/idea.md` |
| Peer analysis | First full pass | `docs/competitor-analysis.md` |
| Site scaffold (home, episode, reveal, gallery) | Built, unstyled | Owner designs the look |
| Drawing intake, video and podcast tools | Built | Needs real narration |
| First test with children | Not started | `docs/first-test.md` |
| GitHub repo | `mikalmorello/glimpse`, public | `main` holds the project; `pre-ai` the first commit |
| Publishing | On: `main` deploys to GitHub Pages | Add the first real episode |

## Decisions
- 2026-12-31, owner: the whole repo is public, planning notes and history included.
- 2026-12-31, owner: no filler text on the site. A section (video, sending drawings, gallery) shows only once it has content.
- Analytics stays off and drawings are not collected until the children's privacy rules are confirmed.

## Rules (from the owner)
- Creative work is human: design, stories and narration. The website and videos say AI assisted development.
  Footer wording is Claude's draft.

## The owner's ideas (to try and change, not specs)
- A story, not an open prompt, with deliberately vague parts. Each episode draws one distinct thing (creature,
  house, monster truck or other) in its own setting. Rhyming and rhythmic if possible.
- Children draw while it plays; pauses are filled with sound or music.
- Say up front what they are drawing. Scary is fine, kept mild in version one.
- Animated, kawaii-like style, less cutesy and more detailed.
- A starter drawing per episode on the site, others build on it.
- Narration should work as both a podcast and a YouTube series.
- The first story is the night ship and the sea creature.
- Videos are grouped in series. The first is a slightly spooky series of six videos; see if it works, then
  expand (other themes, places, holidays, cute subjects).

## Proposed by Claude, not agreed
- Hide the starter drawing and gallery behind a reveal button (built this way).
- Parents email drawings; no upload system yet.
- React and Vite, matching Stereotype.
- Site hidden from search engines (`noindex` in `index.html`) until launch.

## Open questions
- Who draws the starter drawings and the video art?
- Name?
- Where the podcast audio and feed are hosted.
- Is a gallery of emailed drawings enough to start?
