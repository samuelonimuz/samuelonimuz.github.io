import type { CSSProperties } from 'react'

type P = { size?: number; style?: CSSProperties }

const base = (size?: number): CSSProperties => ({
  width: size ?? 36,
  height: size ?? 36,
  imageRendering: 'pixelated',
  shapeRendering: 'crispEdges',
})

export function AppleLogo({ size = 14 }: P) {
  return (
    <svg viewBox="0 0 14 14" style={base(size)} aria-hidden>
      <path
        fill="currentColor"
        d="M8 2h1v1H8zM7 3h1v1H7zM4 4h2v1H4zM8 4h2v1H8zM3 5h1v1H3zM6 5h2v1H6zM9 5h2v1H9zM2 6h1v1H2zM11 6h1v1H11zM2 7h1v1H2zM11 7h1v1H11zM3 8h1v1H3zM10 8h1v1H10zM3 9h1v1H3zM10 9h1v1H10zM4 10h1v1H4zM9 10h1v1H9zM4 11h2v1H4zM8 11h2v1H8zM5 12h1v1H5zM8 12h1v1H8z"
      />
    </svg>
  )
}

export function MacBox({ size = 64 }: P) {
  return (
    <svg viewBox="0 0 32 32" style={base(size)} aria-hidden>
      <rect x="4" y="2" width="24" height="22" fill="#fff" stroke="#000" />
      <rect x="6" y="4" width="20" height="14" fill="#000" />
      <rect x="8" y="6" width="16" height="10" fill="#fff" />
      <rect x="9" y="8" width="2" height="2" fill="#000" />
      <rect x="13" y="8" width="2" height="2" fill="#000" />
      <rect x="17" y="8" width="2" height="2" fill="#000" />
      <rect x="11" y="12" width="6" height="1" fill="#000" />
      <rect x="14" y="20" width="4" height="2" fill="#000" />
      <rect x="6" y="24" width="20" height="6" fill="#fff" stroke="#000" />
      <rect x="10" y="26" width="12" height="1" fill="#000" />
      <rect x="10" y="28" width="6" height="1" fill="#000" />
    </svg>
  )
}

export function DiskIcon({ size = 36 }: P) {
  return (
    <svg viewBox="0 0 32 32" style={base(size)} aria-hidden>
      <rect x="3" y="3" width="26" height="26" fill="#fff" stroke="#000" strokeWidth="1" />
      <rect x="3" y="3" width="26" height="3" fill="#000" />
      <rect x="6" y="9" width="20" height="2" fill="#000" />
      <rect x="6" y="13" width="20" height="1" fill="#000" />
      <rect x="6" y="16" width="20" height="1" fill="#000" />
      <rect x="6" y="22" width="20" height="5" fill="#fff" stroke="#000" />
      <rect x="9" y="24" width="3" height="1" fill="#000" />
      <rect x="9" y="26" width="6" height="0.5" fill="#000" />
    </svg>
  )
}

export function FolderIcon({ size = 36 }: P) {
  return (
    <svg viewBox="0 0 32 32" style={base(size)} aria-hidden>
      <path
        d="M3 9 L3 27 L29 27 L29 12 L15 12 L13 9 Z"
        fill="#fff"
        stroke="#000"
      />
      <path
        d="M3 9 L13 9 L15 12 L29 12"
        fill="none"
        stroke="#000"
      />
      <rect x="6" y="15" width="20" height="1" fill="#000" opacity="0.5" />
    </svg>
  )
}

export function DocIcon({ size = 36 }: P) {
  return (
    <svg viewBox="0 0 32 32" style={base(size)} aria-hidden>
      <path
        d="M6 3 L22 3 L26 7 L26 29 L6 29 Z"
        fill="#fff"
        stroke="#000"
      />
      <path d="M22 3 L22 7 L26 7" fill="none" stroke="#000" />
      <rect x="9" y="11" width="14" height="1" fill="#000" />
      <rect x="9" y="14" width="14" height="1" fill="#000" />
      <rect x="9" y="17" width="14" height="1" fill="#000" />
      <rect x="9" y="20" width="10" height="1" fill="#000" />
      <rect x="9" y="23" width="14" height="1" fill="#000" />
    </svg>
  )
}

export function NoteIcon({ size = 36 }: P) {
  return (
    <svg viewBox="0 0 32 32" style={base(size)} aria-hidden>
      <rect x="5" y="4" width="22" height="24" fill="#fff" stroke="#000" />
      <rect x="5" y="4" width="22" height="3" fill="#000" />
      <rect x="8" y="11" width="16" height="1" fill="#000" />
      <rect x="8" y="14" width="16" height="1" fill="#000" />
      <rect x="8" y="17" width="16" height="1" fill="#000" />
      <rect x="8" y="20" width="12" height="1" fill="#000" />
      <rect x="8" y="23" width="14" height="1" fill="#000" />
    </svg>
  )
}

export function MailboxIcon({ size = 36 }: P) {
  return (
    <svg viewBox="0 0 32 32" style={base(size)} aria-hidden>
      <rect x="4" y="10" width="24" height="14" fill="#fff" stroke="#000" />
      <path d="M4 10 L16 18 L28 10" fill="none" stroke="#000" />
      <rect x="14" y="24" width="4" height="4" fill="#fff" stroke="#000" />
    </svg>
  )
}

export function GithubIcon({ size = 36 }: P) {
  return (
    <svg viewBox="0 0 32 32" style={base(size)} aria-hidden>
      <circle cx="16" cy="16" r="13" fill="#fff" stroke="#000" />
      <path
        d="M16 6 a10 10 0 0 0 -3 19.5 v-3 c-3 0.5 -4-1.5-4-1.5 c-0.5-1-1-1.5-1-1.5 c-1-0.5 0-0.5 0-0.5 c1 0 1.5 1 1.5 1 c1 1.5 2.5 1 3 1 c0-0.5 0.5-1 1-1.5 c-2.5-0.5-5-1.5-5-5.5 c0-1 0.5-2 1-2.5 c0-0.5-0.5-1.5 0-3 c0 0 1 0 2.5 1 a8 8 0 0 1 4.5 0 c1.5 -1 2.5-1 2.5-1 c0.5 1.5 0 2.5 0 3 c0.5 0.5 1 1.5 1 2.5 c0 4 -2.5 5-5 5.5 c0.5 0.5 1 1 1 2 v3 a10 10 0 0 0 -3 -19.5z"
        fill="#000"
      />
    </svg>
  )
}

export function LinkedinIcon({ size = 36 }: P) {
  return (
    <svg viewBox="0 0 32 32" style={base(size)} aria-hidden>
      <rect x="3" y="3" width="26" height="26" fill="#000" />
      <rect x="7" y="13" width="3" height="12" fill="#fff" />
      <rect x="7" y="8" width="3" height="3" fill="#fff" />
      <path
        d="M13 13 h3 v2 c0.5-1 1.5-2 3-2 c3 0 4 2 4 5 v7 h-3 v-6 c0-2 -1-2 -2-2 c-1 0 -2 1 -2 2 v6 h-3 z"
        fill="#fff"
      />
    </svg>
  )
}

export function TrashEmpty({ size = 36 }: P) {
  return (
    <svg viewBox="0 0 32 32" style={base(size)} aria-hidden>
      <rect x="9" y="5" width="14" height="2" fill="#fff" stroke="#000" />
      <rect x="13" y="3" width="6" height="2" fill="#fff" stroke="#000" />
      <path
        d="M8 8 L24 8 L22 28 L10 28 Z"
        fill="#fff"
        stroke="#000"
      />
      <rect x="12" y="12" width="1" height="13" fill="#000" />
      <rect x="16" y="12" width="1" height="13" fill="#000" />
      <rect x="20" y="12" width="1" height="13" fill="#000" />
    </svg>
  )
}

export function PortraitIcon({ size = 80 }: P) {
  return (
    <svg viewBox="0 0 40 40" style={base(size)} aria-hidden>
      <rect x="0" y="0" width="40" height="40" fill="#fff" />
      <circle cx="20" cy="15" r="6" fill="none" stroke="#000" />
      <path
        d="M8 36 c0 -8 6 -12 12 -12 s12 4 12 12"
        fill="none"
        stroke="#000"
      />
      <rect x="14" y="11" width="2" height="2" fill="#000" />
      <rect x="24" y="11" width="2" height="2" fill="#000" />
      <path d="M16 17 q4 2 8 0" fill="none" stroke="#000" />
    </svg>
  )
}

export function GlobeIcon({ size = 36 }: P) {
  return (
    <svg viewBox="0 0 32 32" style={base(size)} aria-hidden>
      <circle cx="16" cy="16" r="12" fill="#fff" stroke="#000" />
      <ellipse cx="16" cy="16" rx="6" ry="12" fill="none" stroke="#000" />
      <ellipse cx="16" cy="16" rx="12" ry="6" fill="none" stroke="#000" />
      <line x1="4" y1="16" x2="28" y2="16" stroke="#000" />
      <line x1="16" y1="4" x2="16" y2="28" stroke="#000" />
    </svg>
  )
}

export function MusicIcon({ size = 36 }: P) {
  return (
    <svg viewBox="0 0 32 32" style={base(size)} aria-hidden>
      <rect x="3" y="4" width="26" height="24" fill="#fff" stroke="#000" />
      <rect x="3" y="4" width="26" height="3" fill="#000" />
      <rect x="6" y="10" width="20" height="11" fill="#fff" stroke="#000" />
      <circle cx="11" cy="15" r="2.5" fill="none" stroke="#000" />
      <circle cx="11" cy="15" r="0.8" fill="#000" />
      <circle cx="21" cy="15" r="2.5" fill="none" stroke="#000" />
      <circle cx="21" cy="15" r="0.8" fill="#000" />
      <rect x="6" y="23" width="20" height="3" fill="#000" />
      <rect x="8" y="24" width="3" height="1" fill="#fff" />
      <rect x="21" y="24" width="3" height="1" fill="#fff" />
      <path
        d="M14 8 v-3 h6 v3"
        fill="none"
        stroke="#000"
      />
    </svg>
  )
}

export function CalcIcon({ size = 36 }: P) {
  return (
    <svg viewBox="0 0 32 32" style={base(size)} aria-hidden>
      <rect x="5" y="3" width="22" height="26" fill="#fff" stroke="#000" />
      <rect x="7" y="5" width="18" height="6" fill="#eaeaea" stroke="#000" />
      <rect x="20" y="7" width="3" height="2" fill="#000" />
      <rect x="16" y="7" width="2" height="2" fill="#000" />
      <rect x="8" y="14" width="3" height="3" fill="#000" />
      <rect x="13" y="14" width="3" height="3" fill="#000" />
      <rect x="18" y="14" width="3" height="3" fill="#000" />
      <rect x="23" y="14" width="0" height="0" fill="#000" />
      <rect x="8" y="19" width="3" height="3" fill="#000" />
      <rect x="13" y="19" width="3" height="3" fill="#000" />
      <rect x="18" y="19" width="3" height="3" fill="#000" />
      <rect x="22" y="14" width="3" height="8" fill="#000" />
      <rect x="8" y="24" width="3" height="3" fill="#000" />
      <rect x="13" y="24" width="3" height="3" fill="#000" />
      <rect x="18" y="24" width="3" height="3" fill="#000" />
      <rect x="22" y="24" width="3" height="3" fill="#000" />
    </svg>
  )
}

export function PaletteIcon({ size = 36 }: P) {
  return (
    <svg viewBox="0 0 32 32" style={base(size)} aria-hidden>
      {/* palette body */}
      <path
        d="M16 4 C7 4 3 10 3 16 C3 22 8 27 14 27 C17 27 17 25 16 24 C15 22 16 20 19 20 L23 20 C27 20 29 18 29 15 C29 8 24 4 16 4 Z"
        fill="#fff"
        stroke="#000"
      />
      {/* paint wells — solid, ringed, dithered, empty */}
      <circle cx="10" cy="11" r="2.5" fill="#000" />
      <circle cx="17" cy="9" r="2.5" fill="#fff" stroke="#000" />
      <circle cx="23" cy="12" r="2.5" fill="#000" />
      <circle cx="9" cy="19" r="2.5" fill="#fff" stroke="#000" />
      {/* thumb hole */}
      <circle cx="20" cy="24" r="2" fill="#fff" stroke="#000" />
    </svg>
  )
}

export function CalendarIcon({ size = 36 }: P) {
  return (
    <svg viewBox="0 0 32 32" style={base(size)} aria-hidden>
      {/* rings */}
      <rect x="10" y="2" width="2" height="4" fill="#000" />
      <rect x="20" y="2" width="2" height="4" fill="#000" />
      {/* body + header band */}
      <rect x="4" y="5" width="24" height="24" fill="#fff" stroke="#000" />
      <rect x="4" y="5" width="24" height="5" fill="#000" />
      {/* day grid */}
      <rect x="7" y="13" width="4" height="3" fill="#000" />
      <rect x="14" y="13" width="4" height="3" fill="#000" />
      <rect x="21" y="13" width="4" height="3" fill="#000" />
      <rect x="7" y="19" width="4" height="3" fill="#000" />
      <rect x="14" y="19" width="4" height="3" fill="#000" />
      <rect x="21" y="19" width="4" height="3" fill="#000" />
      <rect x="7" y="25" width="4" height="2" fill="#000" />
      <rect x="14" y="25" width="4" height="2" fill="#000" />
    </svg>
  )
}

export function TerminalIcon({ size = 36 }: P) {
  return (
    <svg viewBox="0 0 32 32" style={base(size)} aria-hidden>
      <rect x="3" y="5" width="26" height="22" fill="#fff" stroke="#000" />
      <rect x="3" y="5" width="26" height="4" fill="#000" />
      <path d="M7 14 L11 17 L7 20" fill="none" stroke="#000" strokeWidth="1.5" />
      <rect x="13" y="20" width="8" height="1" fill="#000" />
    </svg>
  )
}
