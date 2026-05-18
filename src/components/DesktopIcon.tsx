import { useState, type ReactNode, type PointerEvent as RPE } from 'react'

type DesktopIconProps = {
  id: string
  label: string
  defaultX: number
  defaultY: number
  onOpen: () => void
  children: ReactNode
}

const STORAGE_KEY = 'samuel-os-icons-v1'
const DRAG_THRESHOLD = 4

function loadPositions(): Record<string, { x: number; y: number }> {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}')
  } catch {
    return {}
  }
}

function savePosition(id: string, pos: { x: number; y: number }) {
  const all = loadPositions()
  all[id] = pos
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(all))
  } catch {
    // ignore (private mode / quota)
  }
}

export default function DesktopIcon({
  id,
  label,
  defaultX,
  defaultY,
  onOpen,
  children,
}: DesktopIconProps) {
  const [pos, setPos] = useState(() => {
    const saved = loadPositions()[id]
    return saved ?? { x: defaultX, y: defaultY }
  })
  const [selected, setSelected] = useState(false)

  function onPointerDown(e: RPE<HTMLDivElement>) {
    e.stopPropagation()
    const rect = e.currentTarget.getBoundingClientRect()
    const ox = e.clientX - rect.left
    const oy = e.clientY - rect.top
    const startX = e.clientX
    const startY = e.clientY
    let moved = false
    let last = pos

    function onMove(ev: PointerEvent) {
      const dx = Math.abs(ev.clientX - startX)
      const dy = Math.abs(ev.clientY - startY)
      if (!moved && dx + dy < DRAG_THRESHOLD) return
      moved = true
      const nx = Math.max(0, Math.min(window.innerWidth - 80, ev.clientX - ox))
      const ny = Math.max(22, Math.min(window.innerHeight - 80, ev.clientY - oy))
      last = { x: nx, y: ny }
      setPos(last)
    }

    function onUp() {
      document.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerup', onUp)
      document.removeEventListener('pointercancel', onUp)
      if (moved) savePosition(id, last)
    }

    document.addEventListener('pointermove', onMove)
    document.addEventListener('pointerup', onUp)
    document.addEventListener('pointercancel', onUp)
    setSelected(true)
  }

  return (
    <div
      className={`desktop-icon ${selected ? 'selected' : ''}`}
      style={{ left: pos.x, top: pos.y }}
      onPointerDown={onPointerDown}
      onDoubleClick={onOpen}
      onBlur={() => setSelected(false)}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') onOpen()
      }}
    >
      <div className="icon-img">{children}</div>
      <div className="icon-label">{label}</div>
    </div>
  )
}
