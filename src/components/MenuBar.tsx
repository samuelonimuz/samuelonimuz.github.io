import { useEffect, useRef, useState } from 'react'
import { AppleLogo } from './Icons'
import { THEMES, useTheme } from '../theme/theme'

type MenuBarProps = {
  onOpen: (id: string) => void
  onAbout: () => void
}

const menus = [
  {
    id: 'apple',
    label: <AppleLogo size={14} />,
    items: [
      { id: 'about-mac', label: 'About this Portfolio…' },
      { sep: true },
      { id: 'open-about', label: 'About Samuel' },
      { id: 'open-projects', label: 'Projects' },
      { id: 'open-skills', label: 'Skills' },
      { id: 'open-blog', label: 'Blog' },
      { id: 'open-events', label: 'Events' },
      { id: 'open-design', label: 'Design Notes' },
      { id: 'open-contact', label: 'Contact' },
      { id: 'open-calculator', label: 'Calculator' },
      { id: 'open-spotify', label: 'Samuel.fm' },
      { sep: true },
      { id: 'restart', label: 'Restart', disabled: true },
      { id: 'shutdown', label: 'Shut Down', disabled: true },
    ],
  },
  {
    id: 'file',
    label: 'File',
    items: [
      { id: 'open-about', label: 'Open About', shortcut: '⌘O' },
      { id: 'open-projects', label: 'Open Projects' },
      { id: 'open-resume', label: 'Open Résumé' },
      { sep: true },
      { id: 'quit', label: 'Quit', disabled: true },
    ],
  },
  {
    id: 'edit',
    label: 'Edit',
    items: [
      { id: 'noop', label: 'Undo', disabled: true, shortcut: '⌘Z' },
      { id: 'noop', label: 'Cut', disabled: true, shortcut: '⌘X' },
      { id: 'noop', label: 'Copy', disabled: true, shortcut: '⌘C' },
      { id: 'noop', label: 'Paste', disabled: true, shortcut: '⌘V' },
    ],
  },
  {
    id: 'view',
    label: 'View',
    items: [
      { id: 'noop', label: 'by Icon', disabled: true },
      { id: 'noop', label: 'by Name', disabled: true },
      { id: 'noop', label: 'by Date', disabled: true },
    ],
  },
  {
    id: 'themes',
    label: 'Themes',
    items: [
      { id: 'theme-system7', label: 'Macintosh System 7' },
      { id: 'theme-xp', label: 'Windows XP' },
      { id: 'theme-wordpress', label: 'Plain website' },
    ],
  },
  {
    id: 'special',
    label: 'Special',
    items: [
      { id: 'open-github', label: 'Visit GitHub…' },
      { id: 'open-linkedin', label: 'Visit LinkedIn…' },
      { id: 'open-contact', label: 'Send Email…' },
    ],
  },
] as const

type MenuItem =
  | { sep: true }
  | { id: string; label: string; shortcut?: string; disabled?: boolean }

export default function MenuBar({ onOpen, onAbout }: MenuBarProps) {
  const { theme, setTheme } = useTheme()
  const [openId, setOpenId] = useState<string | null>(null)
  const [time, setTime] = useState(() => new Date())
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 30_000)
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (!ref.current?.contains(e.target as Node)) setOpenId(null)
    }
    document.addEventListener('mousedown', onClick)
    return () => document.removeEventListener('mousedown', onClick)
  }, [])

  function handleAction(id: string) {
    setOpenId(null)
    if (id.startsWith('theme-')) {
      const next = THEMES.find((t) => `theme-${t.id}` === id)
      if (next) setTheme(next.id)
      return
    }
    if (id === 'about-mac') return onAbout()
    if (id === 'open-about') return onOpen('about')
    if (id === 'open-projects') return onOpen('projects')
    if (id === 'open-skills') return onOpen('skills')
    if (id === 'open-blog') return onOpen('blog')
    if (id === 'open-events') return onOpen('events')
    if (id === 'open-design') return onOpen('design')
    if (id === 'open-contact') return onOpen('contact')
    if (id === 'open-resume') return onOpen('resume')
    if (id === 'open-calculator') return onOpen('calculator')
    if (id === 'open-spotify') return onOpen('spotify')
    if (id === 'open-github')
      return window.open('https://github.com/samuelonimuz', '_blank')
    if (id === 'open-linkedin')
      return window.open(
        'https://www.linkedin.com/in/samuel-ojeda-garcia-093b53335/',
        '_blank'
      )
  }

  const timeStr = time.toLocaleTimeString([], {
    hour: 'numeric',
    minute: '2-digit',
  })

  return (
    <div className="menu-bar" ref={ref}>
      {menus.map((m) => (
        <div
          key={m.id}
          className={`menu-item ${openId === m.id ? 'open' : ''}`}
          onClick={() => setOpenId((cur) => (cur === m.id ? null : m.id))}
        >
          {m.label}
          {openId === m.id && (
            <div className="menu-dropdown" onClick={(e) => e.stopPropagation()}>
              {(m.items as readonly MenuItem[]).map((it, i) =>
                'sep' in it ? (
                  <div key={`s${i}`} className="menu-sep" />
                ) : (
                  <div
                    key={`${m.id}-${i}`}
                    className={`menu-row row-with-key ${it.disabled ? 'disabled' : ''}`}
                    onClick={() => !it.disabled && handleAction(it.id)}
                  >
                    <span>
                      {it.id === `theme-${theme}` ? '✓ ' : ''}
                      {it.label}
                    </span>
                    {it.shortcut && <span className="kbd">{it.shortcut}</span>}
                  </div>
                )
              )}
            </div>
          )}
        </div>
      ))}
      <div className="clock">{timeStr}</div>
    </div>
  )
}
