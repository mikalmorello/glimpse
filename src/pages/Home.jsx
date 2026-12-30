import { Link } from 'react-router-dom'
import { EPISODES } from '../lib/site.js'

export default function Home() {
  const series = [...new Set(EPISODES.map((e) => e.series))]
  return series.map((name) => (
    <section key={name}>
      <h2>{name} series</h2>
      <ul>
        {EPISODES.filter((e) => e.series === name).map((e) => <li key={e.slug}><Link to={`/episodes/${e.slug}`}>{e.title}</Link></li>)}
      </ul>
    </section>
  ))
}
