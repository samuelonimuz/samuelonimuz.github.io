import { profile, education, languages } from '../../data/portfolio'
import { PortraitIcon } from '../Icons'

export default function AboutWindow() {
  return (
    <>
      <div className="about-grid">
        <div className="about-avatar">
          <PortraitIcon size={80} />
        </div>
        <div>
          <div style={{ fontSize: 14, fontWeight: 700 }}>{profile.name}</div>
          <div style={{ fontSize: 11, marginTop: 2 }}>{profile.title}</div>
          <div style={{ fontSize: 11, marginTop: 2, color: '#444' }}>
            {profile.location}
          </div>
        </div>
      </div>

      <div className="section-h">Bio</div>
      <p style={{ margin: 0, fontSize: 11, whiteSpace: 'pre-line' }}>
        {profile.bio}
      </p>

      <div className="section-h">Highlights</div>
      <ul style={{ margin: 0, paddingLeft: 16, fontSize: 11 }}>
        {profile.highlights.map((h) => (
          <li key={h}>{h}</li>
        ))}
      </ul>

      <div className="section-h">Education</div>
      <dl className="kv">
        <dt>School</dt>
        <dd>{education.school}</dd>
        <dt>Location</dt>
        <dd>{education.city}</dd>
        <dt>Degree</dt>
        <dd>{education.degree}</dd>
        <dt>Period</dt>
        <dd>{education.period}</dd>
      </dl>
      <div className="tag-row">
        {education.courses.map((c) => (
          <span className="tag" key={c}>
            {c}
          </span>
        ))}
      </div>

      <div className="section-h">Languages</div>
      <dl className="kv">
        {languages.map((l) => (
          <span key={l.name} style={{ display: 'contents' }}>
            <dt>{l.name}</dt>
            <dd>{l.level}</dd>
          </span>
        ))}
      </dl>
    </>
  )
}
