import { projects, type Project } from '../../data/portfolio'
import Gallery from '../Gallery'

function Card({ p }: { p: Project }) {
  return (
    <div className="proj-card">
      {p.cover && (
        <div className="proj-cover">
          <img src={p.cover.src} alt={p.cover.alt || p.cover.caption || ''} />
        </div>
      )}

      <div className="proj-meta">
        {p.period} · {p.category}
      </div>
      <div className="proj-card-h">
        <h3 className="proj-title">{p.title}</h3>
      </div>
      <p className="proj-summary">{p.summary}</p>
      <ul className="proj-bullets">
        {p.bullets.map((b) => (
          <li key={b}>{b}</li>
        ))}
      </ul>
      <div className="tag-row">
        {p.tags.map((t) => (
          <span className="tag" key={t}>
            {t}
          </span>
        ))}
      </div>

      {p.photos && <Gallery photos={p.photos} />}
    </div>
  )
}

export default function ProjectsWindow() {
  const selected = projects.filter((p) => p.featured)
  const rest = projects.filter((p) => !p.featured)

  return (
    <>
      <div className="section-h" style={{ marginTop: 0 }}>
        Selected work
      </div>
      <div className="proj-list">
        {selected.map((p) => (
          <Card key={p.title} p={p} />
        ))}
      </div>

      {rest.length > 0 && (
        <>
          <div className="section-h">Everything else · {rest.length}</div>
          <div className="proj-list">
            {rest.map((p) => (
              <Card key={p.title} p={p} />
            ))}
          </div>
        </>
      )}
    </>
  )
}
