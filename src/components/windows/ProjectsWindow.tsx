import { projects } from '../../data/portfolio'

export default function ProjectsWindow() {
  return (
    <>
      <div style={{ fontSize: 11, marginBottom: 10, color: '#444' }}>
        {projects.length} items · sorted by date
      </div>
      <div className="proj-list">
        {projects.map((p) => (
          <div className="proj-card" key={p.title}>
            <div className="proj-card-h">
              <h3 className="proj-title">{p.title}</h3>
              <span className="proj-date">{p.period}</span>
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
          </div>
        ))}
      </div>
    </>
  )
}
