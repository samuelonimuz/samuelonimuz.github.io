import { useCallback, useState, type ReactNode } from 'react'
import './styles/system7.css'
import Boot from './components/Boot'
import MenuBar from './components/MenuBar'
import DesktopIcon from './components/DesktopIcon'
import Window from './components/Window'
import {
  DiskIcon,
  FolderIcon,
  DocIcon,
  NoteIcon,
  MailboxIcon,
  GithubIcon,
  LinkedinIcon,
  TrashEmpty,
  CalcIcon,
  MusicIcon,
} from './components/Icons'
import AboutWindow from './components/windows/AboutWindow'
import ProjectsWindow from './components/windows/ProjectsWindow'
import SkillsWindow from './components/windows/SkillsWindow'
import BlogWindow from './components/windows/BlogWindow'
import ContactWindow from './components/windows/ContactWindow'
import ResumeWindow from './components/windows/ResumeWindow'
import CalculatorWindow from './components/windows/CalculatorWindow'
import SpotifyWindow from './components/windows/SpotifyWindow'
import { profile } from './data/portfolio'

type OpenWindow = {
  id: string
  title: string
  width: number
  height?: number
  body: ReactNode
  x: number
  y: number
}

const REGISTRY: Record<string, Omit<OpenWindow, 'x' | 'y' | 'id'>> = {
  about: { title: 'About Samuel', width: 480, body: <AboutWindow /> },
  projects: { title: 'Projects', width: 560, body: <ProjectsWindow /> },
  skills: { title: 'Skills.disk', width: 460, body: <SkillsWindow /> },
  blog: { title: 'Notes.txt', width: 460, body: <BlogWindow /> },
  contact: { title: 'Mailbox', width: 420, body: <ContactWindow /> },
  resume: { title: 'Résumé — Samuel Ojeda', width: 540, body: <ResumeWindow /> },
  calculator: { title: 'Calculator', width: 220, body: <CalculatorWindow /> },
  spotify: { title: 'Samuel.fm', width: 360, body: <SpotifyWindow /> },
  trash: {
    title: 'Trash',
    width: 360,
    body: (
      <div style={{ fontSize: 12 }}>
        The Trash is empty.
        <br />
        <span style={{ fontFamily: 'var(--font-geneva)', fontSize: 14 }}>
          (Nothing here. Try one of the icons on the desktop.)
        </span>
      </div>
    ),
  },
  'about-mac': {
    title: 'About this Portfolio',
    width: 360,
    body: (
      <div style={{ fontSize: 12, lineHeight: 1.7 }}>
        <div style={{ fontFamily: 'var(--font-chicago)', fontSize: 14, marginBottom: 6 }}>
          Samuel.OS — Portfolio Edition
        </div>
        <div>Version 1.1 · 2026</div>
        <div>Built with Vite + React + TypeScript.</div>
        <div>Hand-styled in the classic Mac System 7 spirit.</div>
        <div style={{ marginTop: 10, fontSize: 11, color: '#444' }}>
          ⌘ Double-click an icon to open. Drag icons to rearrange — positions
          persist. Drag title bars to move windows.
        </div>
      </div>
    ),
  },
}

function computeStartupLayout(): OpenWindow[] {
  const vw = window.innerWidth
  const vh = window.innerHeight

  const LEFT_GUTTER = 130   // leaves room for left icons (GitHub / LinkedIn)
  const RIGHT_GUTTER = 130  // leaves room for right icons column
  const TOP = 38            // below 22px menu bar
  const GAP = 18

  const minX = LEFT_GUTTER
  const maxX = vw - RIGHT_GUTTER
  const usableW = maxX - minX
  const usableH = vh - TOP - 24

  const aboutDef = REGISTRY.about
  const projDef = REGISTRY.projects
  const spotDef = REGISTRY.spotify

  // ─── Wide: 3 windows tiled — About + Projects on top row, Spotify under About
  if (vw >= 1200 && vh >= 680 && usableW >= aboutDef.width + GAP + projDef.width) {
    const topH = Math.min(360, usableH - 280 - GAP)
    const projH = Math.min(usableH, 580)
    const spotH = Math.min(usableH - topH - GAP, 320)
    return [
      { id: 'about',    ...aboutDef, x: minX,                          y: TOP,                width: aboutDef.width, height: topH },
      { id: 'projects', ...projDef,  x: minX + aboutDef.width + GAP,   y: TOP,                width: projDef.width,  height: projH },
      { id: 'spotify',  ...spotDef,  x: minX,                          y: TOP + topH + GAP,   width: spotDef.width,  height: spotH },
    ]
  }

  // ─── Medium-wide: 2 windows side by side, no Spotify
  if (vw >= 980 && usableW >= aboutDef.width + GAP + projDef.width - 60) {
    const h = Math.min(usableH, 560)
    return [
      { id: 'about',    ...aboutDef, x: minX,                        y: TOP, width: aboutDef.width, height: h },
      { id: 'projects', ...projDef,  x: minX + aboutDef.width + GAP, y: TOP, width: projDef.width,  height: h },
    ]
  }

  // ─── Medium: About on top, Spotify below it (no Projects in startup — too tall)
  if (vw >= 760 && vh >= 720) {
    const aH = Math.min(380, Math.floor(usableH * 0.55))
    const sH = Math.min(usableH - aH - GAP, 320)
    return [
      { id: 'about',   ...aboutDef, x: minX, y: TOP,                width: aboutDef.width, height: aH },
      { id: 'spotify', ...spotDef,  x: minX, y: TOP + aH + GAP,     width: spotDef.width,  height: sH },
    ]
  }

  // ─── Narrow: About only (lets mobile @media kick in)
  return [
    { id: 'about', ...aboutDef, x: 20, y: TOP, width: aboutDef.width, height: usableH - 20 },
  ]
}

export default function App() {
  const [booting, setBooting] = useState(true)
  const [open, setOpen] = useState<OpenWindow[]>([])
  const [activeId, setActiveId] = useState<string | null>(null)
  const [zCounter, setZCounter] = useState(100)

  const onBootDone = useCallback(() => {
    setBooting(false)
    const startup = computeStartupLayout()
    setOpen(startup)
    setActiveId(startup[startup.length - 1]?.id ?? null)
    setZCounter(100 + startup.length)
  }, [])

  const openWindow = useCallback((key: string) => {
    const def = REGISTRY[key]
    if (!def) return
    setOpen((cur) => {
      if (cur.some((w) => w.id === key)) {
        setActiveId(key)
        return cur
      }
      const idx = cur.length
      const x = 60 + idx * 28
      const y = 60 + idx * 24
      return [...cur, { id: key, ...def, x, y }]
    })
    setActiveId(key)
    setZCounter((z) => z + 1)
  }, [])

  const closeWindow = useCallback((id: string) => {
    setOpen((cur) => cur.filter((w) => w.id !== id))
    setActiveId((cur) => (cur === id ? null : cur))
  }, [])

  const focusWindow = useCallback((id: string) => {
    setActiveId(id)
    setZCounter((z) => z + 1)
  }, [])

  if (booting) return <Boot onDone={onBootDone} />

  const rightCol = typeof window !== 'undefined' ? window.innerWidth - 100 : 1000

  return (
    <div className="desktop" onMouseDown={() => setActiveId(null)}>
      <MenuBar onOpen={openWindow} onAbout={() => openWindow('about-mac')} />

      <DesktopIcon id="disk" label={`${profile.githubHandle}.disk`} defaultX={rightCol} defaultY={30} onOpen={() => openWindow('about')}>
        <DiskIcon size={36} />
      </DesktopIcon>

      <DesktopIcon id="projects" label="Projects" defaultX={rightCol} defaultY={120} onOpen={() => openWindow('projects')}>
        <FolderIcon size={36} />
      </DesktopIcon>

      <DesktopIcon id="skills" label="Skills" defaultX={rightCol} defaultY={210} onOpen={() => openWindow('skills')}>
        <DiskIcon size={36} />
      </DesktopIcon>

      <DesktopIcon id="notes" label="Notes" defaultX={rightCol} defaultY={300} onOpen={() => openWindow('blog')}>
        <NoteIcon size={36} />
      </DesktopIcon>

      <DesktopIcon id="resume" label="Résumé.pdf" defaultX={rightCol} defaultY={390} onOpen={() => openWindow('resume')}>
        <DocIcon size={36} />
      </DesktopIcon>

      <DesktopIcon id="mailbox" label="Mailbox" defaultX={rightCol} defaultY={480} onOpen={() => openWindow('contact')}>
        <MailboxIcon size={36} />
      </DesktopIcon>

      <DesktopIcon id="calc" label="Calculator" defaultX={rightCol - 90} defaultY={30} onOpen={() => openWindow('calculator')}>
        <CalcIcon size={36} />
      </DesktopIcon>

      <DesktopIcon id="spotify" label="Samuel.fm" defaultX={rightCol - 90} defaultY={120} onOpen={() => openWindow('spotify')}>
        <MusicIcon size={36} />
      </DesktopIcon>

      <DesktopIcon id="github" label="GitHub" defaultX={30} defaultY={30} onOpen={() => window.open(profile.github, '_blank')}>
        <GithubIcon size={36} />
      </DesktopIcon>

      <DesktopIcon id="linkedin" label="LinkedIn" defaultX={30} defaultY={120} onOpen={() => window.open(profile.linkedin, '_blank')}>
        <LinkedinIcon size={36} />
      </DesktopIcon>

      <DesktopIcon id="trash" label="Trash" defaultX={typeof window !== 'undefined' ? window.innerWidth - 80 : 900} defaultY={typeof window !== 'undefined' ? window.innerHeight - 90 : 600} onOpen={() => openWindow('trash')}>
        <TrashEmpty size={36} />
      </DesktopIcon>

      {open.map((w, i) => (
        <Window
          key={w.id}
          title={w.title}
          initialX={w.x}
          initialY={w.y}
          width={w.width}
          height={w.height}
          active={activeId === w.id}
          zIndex={activeId === w.id ? zCounter + 1 : 50 + i}
          onClose={() => closeWindow(w.id)}
          onFocus={() => focusWindow(w.id)}
        >
          {w.body}
        </Window>
      ))}
    </div>
  )
}
