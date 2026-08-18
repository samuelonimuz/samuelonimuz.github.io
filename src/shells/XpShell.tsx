import { useEffect, useRef, useState } from 'react'
import '../styles/xp.css'
import { REGISTRY } from '../windows'
import { THEMES, useTheme } from '../theme/theme'
import { profile } from '../data/portfolio'

type OpenWin = { id: string; x: number; y: number; z: number; minimised: boolean }

const DESKTOP_ICONS = [
  { id: 'about', label: 'About Me', glyph: 'user' },
  { id: 'projects', label: 'My Projects', glyph: 'folder' },
  { id: 'blog', label: 'Notes', glyph: 'text' },
  { id: 'events', label: 'Events', glyph: 'calendar' },
  { id: 'design', label: 'Design Notes', glyph: 'paint' },
  { id: 'spotify', label: 'Media Player', glyph: 'media' },
  { id: 'resume', label: 'Resume', glyph: 'text' },
  { id: 'contact', label: 'Contact', glyph: 'mail' },
] as const

const START_ITEMS = [
  { id: 'about', label: 'About Me' },
  { id: 'projects', label: 'My Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'blog', label: 'Notes' },
  { id: 'events', label: 'Events' },
  { id: 'design', label: 'Design Notes' },
  { id: 'resume', label: 'Resume' },
  { id: 'contact', label: 'Contact' },
  { id: 'calculator', label: 'Calculator' },
] as const

/** Flat, blocky stand-ins for the XP icon set — drawn, not downloaded. */
function XpGlyph({ kind }: { kind: string }) {
  if (kind === 'folder')
    return (
      <svg viewBox="0 0 32 32" className="xp-glyph">
        <path d="M2 8h11l3 3h14v17H2z" fill="#f7c14b" stroke="#c9922b" />
        <path d="M2 13h28v15H2z" fill="#ffd873" stroke="#c9922b" />
      </svg>
    )
  if (kind === 'text')
    return (
      <svg viewBox="0 0 32 32" className="xp-glyph">
        <path d="M6 2h14l6 6v22H6z" fill="#fff" stroke="#8d9bb5" />
        <path d="M20 2v6h6" fill="#dde5f2" stroke="#8d9bb5" />
        <g stroke="#5b7bb5">
          <path d="M10 13h12M10 17h12M10 21h8" />
        </g>
      </svg>
    )
  if (kind === 'user')
    return (
      <svg viewBox="0 0 32 32" className="xp-glyph">
        <circle cx="16" cy="11" r="6" fill="#f2c9a0" stroke="#a97c4e" />
        <path d="M4 30c0-7 5-11 12-11s12 4 12 11z" fill="#3f8cf3" stroke="#1e58b5" />
      </svg>
    )
  if (kind === 'calendar')
    return (
      <svg viewBox="0 0 32 32" className="xp-glyph">
        <rect x="3" y="5" width="26" height="24" fill="#fff" stroke="#8d9bb5" />
        <rect x="3" y="5" width="26" height="7" fill="#d94f43" stroke="#a33228" />
        <g fill="#5b7bb5">
          <rect x="7" y="16" width="4" height="4" />
          <rect x="14" y="16" width="4" height="4" />
          <rect x="21" y="16" width="4" height="4" />
          <rect x="7" y="22" width="4" height="4" />
          <rect x="14" y="22" width="4" height="4" />
        </g>
      </svg>
    )
  if (kind === 'paint')
    return (
      <svg viewBox="0 0 32 32" className="xp-glyph">
        <path
          d="M16 3C8 3 3 9 3 16s5 12 11 12c3 0 3-2 2-3s0-3 3-3h4c4 0 6-2 6-6 0-7-6-13-13-13Z"
          fill="#fff"
          stroke="#8d9bb5"
        />
        <circle cx="10" cy="11" r="2.5" fill="#d94f43" />
        <circle cx="17" cy="9" r="2.5" fill="#3f8cf3" />
        <circle cx="23" cy="13" r="2.5" fill="#7cb342" />
        <circle cx="9" cy="19" r="2.5" fill="#f7c14b" />
      </svg>
    )
  if (kind === 'media')
    return (
      <svg viewBox="0 0 32 32" className="xp-glyph">
        <circle cx="16" cy="16" r="13" fill="#e8703a" stroke="#a8471c" />
        <circle cx="16" cy="16" r="6" fill="#fff" stroke="#a8471c" />
        <path d="M14 12l6 4-6 4z" fill="#a8471c" />
      </svg>
    )
  return (
    <svg viewBox="0 0 32 32" className="xp-glyph">
      <rect x="3" y="7" width="26" height="18" fill="#fff" stroke="#8d9bb5" />
      <path d="M3 7l13 10L29 7" fill="none" stroke="#5b7bb5" />
    </svg>
  )
}

function useClock() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 30_000)
    return () => clearInterval(id)
  }, [])
  return now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })
}

export default function XpShell() {
  const { theme, setTheme } = useTheme()
  const [open, setOpen] = useState<OpenWin[]>([{ id: 'about', x: 90, y: 60, z: 1, minimised: false }])
  const [z, setZ] = useState(2)
  const [active, setActive] = useState<string | null>('about')
  const [startOpen, setStartOpen] = useState(false)
  const drag = useRef<{ id: string; dx: number; dy: number } | null>(null)
  const time = useClock()

  function focus(id: string) {
    setZ((v) => v + 1)
    setActive(id)
    setOpen((cur) => cur.map((w) => (w.id === id ? { ...w, z: z + 1, minimised: false } : w)))
  }

  function openWin(id: string) {
    setStartOpen(false)
    setOpen((cur) => {
      if (cur.some((w) => w.id === id)) return cur
      const i = cur.length
      return [...cur, { id, x: 90 + i * 26, y: 60 + i * 24, z: z + 1, minimised: false }]
    })
    focus(id)
  }

  function close(id: string) {
    setOpen((cur) => cur.filter((w) => w.id !== id))
  }

  useEffect(() => {
    function move(e: MouseEvent) {
      const d = drag.current
      if (!d) return
      setOpen((cur) =>
        cur.map((w) =>
          w.id === d.id
            ? { ...w, x: Math.max(0, e.clientX - d.dx), y: Math.max(0, e.clientY - d.dy) }
            : w
        )
      )
    }
    function up() {
      drag.current = null
    }
    window.addEventListener('mousemove', move)
    window.addEventListener('mouseup', up)
    return () => {
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mouseup', up)
    }
  }, [])

  return (
    <div className="xp-desktop" onMouseDown={() => setStartOpen(false)}>
      <div className="xp-icons">
        {DESKTOP_ICONS.map((ic) => (
          <button key={ic.id} className="xp-icon" onDoubleClick={() => openWin(ic.id)}>
            <XpGlyph kind={ic.glyph} />
            <span>{ic.label}</span>
          </button>
        ))}
      </div>

      {open.map((w) => {
        const def = REGISTRY[w.id]
        if (!def || w.minimised) return null
        return (
          <div
            key={w.id}
            className={`xp-window ${active === w.id ? 'is-active' : ''}`}
            style={{ left: w.x, top: w.y, width: def.width, zIndex: w.z }}
            onMouseDown={() => focus(w.id)}
          >
            <div
              className="xp-titlebar"
              onMouseDown={(e) => {
                drag.current = { id: w.id, dx: e.clientX - w.x, dy: e.clientY - w.y }
              }}
            >
              <span className="xp-title">{def.xpTitle ?? def.title}</span>
              <span className="xp-buttons">
                <button
                  className="xp-btn xp-min"
                  onClick={() =>
                    setOpen((cur) =>
                      cur.map((o) => (o.id === w.id ? { ...o, minimised: true } : o))
                    )
                  }
                  aria-label="Minimise"
                >
                  _
                </button>
                <button className="xp-btn xp-max" aria-label="Maximise" disabled>
                  ▫
                </button>
                <button className="xp-btn xp-close" onClick={() => close(w.id)} aria-label="Close">
                  ✕
                </button>
              </span>
            </div>
            <div className="xp-body">{def.body}</div>
          </div>
        )
      })}

      <div className="xp-taskbar" onMouseDown={(e) => e.stopPropagation()}>
        <button
          className={`xp-start ${startOpen ? 'is-open' : ''}`}
          onClick={() => setStartOpen((v) => !v)}
        >
          <span className="xp-flag" />
          start
        </button>

        <div className="xp-tasks">
          {open.map((w) => (
            <button
              key={w.id}
              className={`xp-task ${active === w.id && !w.minimised ? 'is-active' : ''}`}
              onClick={() =>
                w.minimised || active !== w.id
                  ? focus(w.id)
                  : setOpen((cur) =>
                      cur.map((o) => (o.id === w.id ? { ...o, minimised: true } : o))
                    )
              }
            >
              {REGISTRY[w.id]?.xpTitle ?? REGISTRY[w.id]?.title}
            </button>
          ))}
        </div>

        <div className="xp-tray">{time}</div>
      </div>

      {startOpen && (
        <div className="xp-startmenu" onMouseDown={(e) => e.stopPropagation()}>
          <div className="xp-startmenu-head">
            <span className="xp-avatar" />
            {profile.name}
          </div>
          <div className="xp-startmenu-cols">
            <div className="xp-startmenu-col">
              {START_ITEMS.map((it) => (
                <button key={it.id} className="xp-startitem" onClick={() => openWin(it.id)}>
                  {it.label}
                </button>
              ))}
            </div>
            <div className="xp-startmenu-col xp-startmenu-col--right">
              <div className="xp-startmenu-label">Display Properties</div>
              {THEMES.map((t) => (
                <button
                  key={t.id}
                  className={`xp-startitem ${theme === t.id ? 'is-current' : ''}`}
                  onClick={() => setTheme(t.id)}
                >
                  {theme === t.id ? '● ' : '○ '}
                  {t.label}
                </button>
              ))}
              <div className="xp-startmenu-sep" />
              <a className="xp-startitem" href={profile.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
              <a className="xp-startitem" href={profile.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
