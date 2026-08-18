import { profile, education, languages } from '../../data/portfolio'
import Avatar from '../Avatar'
import Prose from '../Prose'

export default function AboutWindow() {
  return (
    <>
      <div className="about-grid">
        <div className="about-avatar">
          <Avatar size={80} />
        </div>
        <div>
          <div className="id-name">{profile.name}</div>
          <div className="id-title">{profile.title}</div>
          <div className="id-place">{profile.location}</div>
          {profile.status && (
            <div className="status-pill">
              <span className="status-dot" /> {profile.status}
            </div>
          )}
        </div>
      </div>

      <p className="tagline">{profile.tagline}</p>

      <p className="intro">{profile.intro.replace(/\n/g, ' ')}</p>

      {profile.cv && (
        <a className="post-link" href={profile.cv} download>
          ↓ Download CV (PDF)
        </a>
      )}

      <div className="section-h">Stack</div>
      <div className="tag-row">
        {profile.stack.map((s) => (
          <span className="tag" key={s}>
            {s}
          </span>
        ))}
      </div>

      <div className="section-h">Bio</div>
      <Prose>{profile.bio}</Prose>

      <div className="section-h">Highlights</div>
      <ul className="bullets">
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
