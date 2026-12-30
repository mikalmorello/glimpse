import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { SITE, EPISODES, asset } from '../lib/site.js'

export default function Episode() {
  const { slug } = useParams()
  const episode = EPISODES.find((e) => e.slug === slug)
  if (!episode) return <p>Episode not found.</p>
  return <EpisodePage key={slug} episode={episode} />
}

function EpisodePage({ episode }) {
  const [revealed, setRevealed] = useState(false)
  const { title, youtubeId, audio, starterDrawing, drawings } = episode
  const mail = SITE.submissionEmail &&
    `mailto:${SITE.submissionEmail}?subject=${encodeURIComponent(`Drawing for ${title}`)}`
  return (
    <>
      <h1>{title}</h1>
      {youtubeId
        ? <iframe title={title} src={`https://www.youtube-nocookie.com/embed/${youtubeId}`} allowFullScreen />
        : <p className="placeholder">Video goes here</p>}
      {audio && <audio controls src={asset(audio.file)} />}

      <h2>Grown-ups: send a drawing</h2>
      {mail
        ? <p><a href={mail}>Email the drawing to us</a>. Leave names and faces out of the picture.</p>
        : <p>Sending drawings is not open yet.</p>}

      <h2>How others drew it</h2>
      {!revealed
        ? <button onClick={() => setRevealed(true)}>I have finished drawing. Show me!</button>
        : (
          <ul className="gallery">
            <li>
              {starterDrawing
                ? <figure><img src={asset(starterDrawing)} alt={`Our drawing for ${title}`} /><figcaption>Our drawing</figcaption></figure>
                : <p className="placeholder">Our starter drawing goes here</p>}
            </li>
            {drawings.map((d) => (
              <li key={d.file}>
                <figure>
                  <img src={asset(d.file)} alt={d.firstName ? `Drawing by ${d.firstName}` : 'A drawing'} loading="lazy" />
                  {d.firstName && <figcaption>{d.firstName}</figcaption>}
                </figure>
              </li>
            ))}
          </ul>
        )}
    </>
  )
}
