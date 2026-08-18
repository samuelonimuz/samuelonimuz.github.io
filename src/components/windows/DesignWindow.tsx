import { design } from '../../data/portfolio'
import Prose from '../Prose'

export default function DesignWindow() {
  return (
    <>
      <p className="tagline">{design.headline}</p>

      <Prose>{design.intro}</Prose>

      {design.sections.map((s) => (
        <div key={s.title}>
          <div className="section-h">{s.title}</div>
          <Prose>{s.body}</Prose>
        </div>
      ))}

      <div className="section-h">Credits</div>
      <dl className="kv kv-wide">
        {design.references.map((r) => (
          <span key={r.label} style={{ display: 'contents' }}>
            <dt>
              {r.url ? (
                <a href={r.url} target="_blank" rel="noreferrer">
                  {r.label}
                </a>
              ) : (
                r.label
              )}
            </dt>
            <dd>{r.note}</dd>
          </span>
        ))}
      </dl>
    </>
  )
}
