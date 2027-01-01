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
  const hasDrawings = Boolean(starterDrawing || drawings.length)
  const mail = SITE.submissionEmail &&
    `mailto:${SITE.submissionEmail}?subject=${encodeURIComponent(`Drawing for ${title}`)}`
  return (
    <>
      <h1>{title}</h1>
      {youtubeId && <iframe title={title} src={`https://www.youtube-nocookie.com/embed/${youtubeId}`} allowFullScreen />}
      {audio && <audio controls src={asset(audio.file)} />}

      {mail && (
        <>
          <h2>Grown-ups: send a drawing</h2>
          <p><a href={mail}>Email the drawing to us</a>. Leave names and faces out of the picture.</p>
        </>
      )}

      {hasDrawings && <h2>How others drew it</h2>}
      {hasDrawings && (!revealed
        ? <button onClick={() => setRevealed(true)}>I have finished drawing. Show me!</button>
        : (
          <ul className="gallery">
            {starterDrawing && (
              <li>
                <figure><img src={asset(starterDrawing)} alt={`Our drawing for ${title}`} /><figcaption>Our drawing</figcaption></figure>
              </li>
            )}
            {drawings.map((d) => (
              <li key={d.file}>
                <figure>
                  <img src={asset(d.file)} alt={d.firstName ? `Drawing by ${d.firstName}` : 'A drawing'} loading="lazy" />
                  {d.firstName && <figcaption>{d.firstName}</figcaption>}
                </figure>
              </li>
            ))}
          </ul>
        ))}
    </>
  )
}
