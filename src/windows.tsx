import type { ReactNode } from 'react'
import AboutWindow from './components/windows/AboutWindow'
import ProjectsWindow from './components/windows/ProjectsWindow'
import SkillsWindow from './components/windows/SkillsWindow'
import BlogWindow from './components/windows/BlogWindow'
import ContactWindow from './components/windows/ContactWindow'
import ResumeWindow from './components/windows/ResumeWindow'
import CalculatorWindow from './components/windows/CalculatorWindow'
import SpotifyWindow from './components/windows/SpotifyWindow'
import EventsWindow from './components/windows/EventsWindow'
import DesignWindow from './components/windows/DesignWindow'

export type WindowDef = {
  /** Title used by the Mac shell. */
  title: string
  /** Title used by the Windows shell, where names read less like filenames. */
  xpTitle?: string
  /** Heading used by the plain-website shell. */
  plainTitle?: string
  width: number
  body: ReactNode
  /** Hidden from the plain-website shell (chrome, not content). */
  chromeOnly?: boolean
}

/**
 * One registry, three shells. Every theme renders these same components —
 * only the frame around them changes.
 */
export const REGISTRY: Record<string, WindowDef> = {
  about: {
    title: 'About Samuel',
    xpTitle: 'About Me',
    plainTitle: 'About me',
    width: 480,
    body: <AboutWindow />,
  },
  projects: {
    title: 'Projects',
    xpTitle: 'My Projects',
    plainTitle: 'Projects',
    width: 560,
    body: <ProjectsWindow />,
  },
  skills: {
    title: 'Skills.disk',
    xpTitle: 'Skills',
    plainTitle: 'Skills',
    width: 460,
    body: <SkillsWindow />,
  },
  blog: {
    title: 'Notes.txt',
    xpTitle: 'Notes - Notepad',
    plainTitle: 'Blog',
    width: 460,
    body: <BlogWindow />,
  },
  events: {
    title: 'Events',
    xpTitle: 'Events',
    plainTitle: 'Events attended',
    width: 480,
    body: <EventsWindow />,
  },
  design: {
    title: 'Design Notes',
    xpTitle: 'Design Notes',
    plainTitle: 'Design & inspiration',
    width: 500,
    body: <DesignWindow />,
  },
  contact: {
    title: 'Mailbox',
    xpTitle: 'Contact',
    plainTitle: 'Contact',
    width: 420,
    body: <ContactWindow />,
  },
  resume: {
    title: 'Résumé — Samuel Ojeda',
    xpTitle: 'Resume',
    plainTitle: 'Résumé',
    width: 540,
    body: <ResumeWindow />,
  },
  calculator: {
    title: 'Calculator',
    xpTitle: 'Calculator',
    width: 220,
    body: <CalculatorWindow />,
    chromeOnly: true,
  },
  spotify: {
    title: 'Samuel.fm',
    xpTitle: 'Windows Media Player',
    plainTitle: 'Podcast',
    width: 360,
    body: <SpotifyWindow />,
  },
  trash: {
    title: 'Trash',
    xpTitle: 'Recycle Bin',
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
    chromeOnly: true,
  },
  'about-mac': {
    title: 'About this Portfolio',
    xpTitle: 'About this Portfolio',
    width: 360,
    body: (
      <div style={{ fontSize: 12, lineHeight: 1.7 }}>
        <div
          style={{
            fontFamily: 'var(--font-chicago)',
            fontSize: 14,
            marginBottom: 6,
          }}
        >
          Samuel.OS — Portfolio Edition
        </div>
        <div>Version 1.2 · 2026</div>
        <div>Built with Vite + React + TypeScript.</div>
        <div>Three themes, one set of content.</div>
        <div style={{ marginTop: 10, fontSize: 11, color: '#444' }}>
          ⌘ Double-click an icon to open. Drag icons to rearrange — positions
          persist. Drag title bars to move windows.
        </div>
      </div>
    ),
    chromeOnly: true,
  },
}

/** Reading order for the plain-website shell. */
export const PLAIN_ORDER = [
  'about',
  'projects',
  'events',
  'blog',
  'spotify',
  'skills',
  'design',
  'resume',
  'contact',
]
