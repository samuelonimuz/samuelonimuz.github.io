import { useEffect, useState } from 'react'
import '../styles/plain.css'
import { REGISTRY } from '../windows'
import { THEMES, useTheme, type Theme } from '../theme/theme'
import { profile, blog, projects, events } from '../data/portfolio'

type Page = {
  id: string
  label: string
  /** Window ids from the shared registry, rendered top to bottom. */
  parts: string[]
  /** Optional lead paragraph above the content. */
  lead?: string
}

const PAGES: Page[] = [
  { id: 'home', label: 'Home', parts: [] },
  {
    id: 'about',
    label: 'About',
    parts: ['about', 'skills'],
    lead: 'Who I am, what I work with, and where I studied.',
  },
  {
    id: 'projects',
    label: 'Projects',
    parts: ['projects'],
    lead: 'Selected work first, everything else after it.',
  },
  {
    id: 'events',
    label: 'Events',
    parts: ['events'],
    lead: 'Tech&Meet sessions I attended in person, with a reflection on each.',
  },
  {
    id: 'blog',
    label: 'Blog',
    parts: ['blog', 'spotify'],
    lead: 'Notes from the desk, and the podcast episode.',
  },
  {
    id: 'design',
    label: 'Design',
    parts: ['design'],
    lead: 'Why this site looks the way it does.',
  },
  { id: 'cv', label: 'CV', parts: ['resume'] },
  { id: 'contact', label: 'Contact', parts: ['contact'] },
]

function currentPageId() {
  const id = window.location.hash.replace(/^#\/?/, '')
  return PAGES.some((p) => p.id === id) ? id : 'home'
}

export default function PlainShell() {
  const { theme, setTheme } = useTheme()
  const [pageId, setPageId] = useState(currentPageId)
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    const onHash = () => {
      setPageId(currentPageId())
      window.scrollTo({ top: 0 })
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  const page = PAGES.find((p) => p.id === pageId) ?? PAGES[0]

  function seeTheMagic() {
    setLeaving(true)
    setTimeout(() => setTheme('system7'), 900)
  }

  return (
    <div className={`plain ${leaving ? 'is-leaving' : ''}`}>
      <header className="plain-header">
        <div className="plain-bar">
          <a className="plain-brand" href="#/home">
            <span className="plain-brand-name">{profile.name}</span>
            <span className="plain-brand-role">{profile.title}</span>
          </a>
          <nav className="plain-nav">
            {PAGES.map((p) => (
              <a
                key={p.id}
                href={`#/${p.id}`}
                className={p.id === pageId ? 'is-current' : ''}
                aria-current={p.id === pageId ? 'page' : undefined}
              >
                {p.label}
              </a>
            ))}
          </nav>

          <label className="plain-theme">
            <span>Theme</span>
            <select
              value={theme}
              onChange={(e) => setTheme(e.target.value as Theme)}
            >
              {THEMES.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.label}
                </option>
              ))}
            </select>
          </label>
        </div>
      </header>

      <main className="plain-main">
        {page.id === 'home' ? (
          <HomePage onMagic={seeTheMagic} />
        ) : (
          <article className="plain-page">
            <header className="plain-page-head">
              <h1>{page.label}</h1>
              {page.lead && <p className="plain-lead">{page.lead}</p>}
            </header>

            {page.id === 'cv' && profile.cv && (
              <a className="plain-cta plain-cta--small" href={profile.cv} download>
                ↓ Download CV (PDF)
              </a>
            )}

            {page.parts.map((id) => {
              const def = REGISTRY[id]
              if (!def) return null
              const blockTitle = def.plainTitle ?? def.title
              // Only label a block when the page holds more than one and the
              // label adds something the page heading doesn't already say.
              const showTitle = page.parts.length > 1 && blockTitle !== page.label
              return (
                <section key={id} className="plain-block">
                  {showTitle && <h2 className="plain-block-title">{blockTitle}</h2>}
                  {def.body}
                </section>
              )
            })}
          </article>
        )}
      </main>

      <footer className="plain-footer">
        <div className="plain-footer-inner">
          <div>
            <div className="plain-footer-title">Themes</div>
            <div className="plain-footer-themes">
              {THEMES.map((t) => (
                <button key={t.id} className="plain-linkbtn" onClick={() => setTheme(t.id)}>
                  {t.label}
                </button>
              ))}
            </div>
          </div>
          <div>
            <div className="plain-footer-title">Elsewhere</div>
            <div className="plain-footer-themes">
              <a href={profile.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
              <a href={`mailto:${profile.email}`}>Email</a>
              {profile.cv && (
                <a href={profile.cv} download>
                  CV (PDF)
                </a>
              )}
            </div>
          </div>
        </div>
        <p className="plain-colophon">
          © 2026 {profile.name} · Built with Vite, React and TypeScript — no CMS
          was harmed in the making of this website.
        </p>
      </footer>

      {leaving && <div className="magic-flash" />}
    </div>
  )
}

function HomePage({ onMagic }: { onMagic: () => void }) {
  return (
    <>
      <section className="plain-hero">
        <p className="plain-kicker">Portfolio · 2026</p>
        <h1 className="plain-hero-title">{profile.tagline}</h1>
        <p className="plain-hero-text">{profile.intro.replace(/\n/g, ' ')}</p>

        <div className="plain-hero-actions">
          <a className="plain-cta" href="#/projects">
            View selected work →
          </a>
          {profile.cv && (
            <a className="plain-cta plain-cta--ghost" href={profile.cv} download>
              ↓ Download CV (PDF)
            </a>
          )}
        </div>

        <div className="plain-stack">
          {profile.stack.map((s) => (
            <span key={s}>{s}</span>
          ))}
        </div>
      </section>

      <section className="plain-magic">
        <button className="magic-btn" onClick={onMagic}>
          <span className="magic-btn-dither" />
          <span className="magic-btn-label">
            <RewindIcon />
            Go back in history
          </span>
        </button>
        <p className="magic-hint">
          This is the ordinary version of my portfolio.
          <br />
          The button takes you to 1991.
        </p>
      </section>

      <section className="plain-cards">
        <a className="plain-card" href="#/projects">
          <span className="plain-card-n">{projects.length}</span>
          <span className="plain-card-l">Projects</span>
          <span className="plain-card-d">
            From an OpenShift platform to a football manager simulation.
          </span>
        </a>
        <a className="plain-card" href="#/events">
          <span className="plain-card-n">{events.length}</span>
          <span className="plain-card-l">Events attended</span>
          <span className="plain-card-d">
            Tech&amp;Meet sessions on AI, cyber defence and cross-platform work.
          </span>
        </a>
        <a className="plain-card" href="#/blog">
          <span className="plain-card-n">{blog.length}</span>
          <span className="plain-card-l">Blog posts</span>
          <span className="plain-card-d">
            A hackathon, a podcast, and notes on things I broke first.
          </span>
        </a>
      </section>

      <section className="plain-recent">
        <h2>Latest posts</h2>
        <ul>
          {blog.slice(0, 5).map((p) => (
            <li key={p.title}>
              <a href="#/blog">{p.title}</a>
              <span className="plain-recent-date">{p.date}</span>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}

/** Rewind arrow drawn column by column on a 13x12 pixel grid. */
function RewindIcon() {
  const cols = [
    [5, 2],
    [4, 4],
    [3, 6],
    [2, 8],
    [1, 10],
    [0, 12],
  ]
  return (
    <svg className="magic-rewind" viewBox="0 0 13 12" aria-hidden>
      {cols.map(([y, h], x) => (
        <g key={x}>
          <rect x={x} y={y} width="1" height={h} />
          <rect x={x + 7} y={y} width="1" height={h} />
        </g>
      ))}
    </svg>
  )
}
