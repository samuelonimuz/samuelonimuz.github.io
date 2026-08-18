import { profile } from '../../data/portfolio'
import { GithubIcon, LinkedinIcon, MailboxIcon, GlobeIcon } from '../Icons'

export default function ContactWindow() {
  return (
    <>
      <div className="status-pill" style={{ marginBottom: 12 }}>
        <span className="status-dot" /> {profile.status}
      </div>
      <div className="section-h">Direct</div>
      <dl className="kv">
        <dt>Email</dt>
        <dd>
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
        </dd>
        <dt>Phone</dt>
        <dd>{profile.phone}</dd>
        <dt>Based in</dt>
        <dd>{profile.location}</dd>
      </dl>

      <div className="section-h">Around the web</div>
      <div className="contact-list">
        <a href={profile.github} target="_blank" rel="noreferrer">
          <GithubIcon size={20} /> github.com/{profile.githubHandle}
        </a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer">
          <LinkedinIcon size={20} /> LinkedIn — Samuel Ojeda
        </a>
        <a href={`mailto:${profile.email}`}>
          <MailboxIcon size={20} /> Send a letter
        </a>
        {profile.cv && (
          <a href={profile.cv} download>
            <GlobeIcon size={20} /> Download my CV (PDF)
          </a>
        )}
      </div>
    </>
  )
}
