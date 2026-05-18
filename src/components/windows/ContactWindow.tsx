import { profile } from '../../data/portfolio'
import { GithubIcon, LinkedinIcon, MailboxIcon, GlobeIcon } from '../Icons'

export default function ContactWindow() {
  return (
    <>
      <div style={{ fontSize: 12, marginBottom: 10 }}>
        Open to junior software engineering / DevOps roles starting May 2026.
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
        <a href="#" onClick={(e) => e.preventDefault()}>
          <GlobeIcon size={20} /> samuel.dev — coming soon
        </a>
      </div>
    </>
  )
}
