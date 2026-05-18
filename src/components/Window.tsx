import { useCallback, useEffect, useRef, useState, type ReactNode, type PointerEvent as ReactPointerEvent } from 'react'

type WindowProps = {
  title: string
  initialX: number
  initialY: number
  width?: number
  height?: number
  zIndex: number
  active: boolean
  onClose: () => void
  onFocus: () => void
  children: ReactNode
}

export default function Window({
  title,
  initialX,
  initialY,
  width = 480,
  height,
  zIndex,
  active,
  onClose,
  onFocus,
  children,
}: WindowProps) {
  const [pos, setPos] = useState({ x: initialX, y: initialY })
  const dragOffset = useRef<{ dx: number; dy: number } | null>(null)
  const winRef = useRef<HTMLDivElement>(null)

  const onPointerDown = useCallback(
    (e: ReactPointerEvent<HTMLDivElement>) => {
      if ((e.target as HTMLElement).closest('.window-close')) return
      onFocus()
      const rect = winRef.current!.getBoundingClientRect()
      dragOffset.current = { dx: e.clientX - rect.left, dy: e.clientY - rect.top }
      ;(e.target as Element).setPointerCapture?.(e.pointerId)
    },
    [onFocus]
  )

  const onPointerMove = useCallback((e: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragOffset.current) return
    const { dx, dy } = dragOffset.current
    const nx = Math.max(0, Math.min(window.innerWidth - 80, e.clientX - dx))
    const ny = Math.max(22, Math.min(window.innerHeight - 30, e.clientY - dy))
    setPos({ x: nx, y: ny })
  }, [])

  const onPointerUp = useCallback((e: ReactPointerEvent<HTMLDivElement>) => {
    dragOffset.current = null
    ;(e.target as Element).releasePointerCapture?.(e.pointerId)
  }, [])

  useEffect(() => {
    function onResize() {
      setPos((p) => ({
        x: Math.min(p.x, window.innerWidth - 80),
        y: Math.min(p.y, window.innerHeight - 30),
      }))
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  return (
    <div
      ref={winRef}
      className={`window ${active ? 'is-active' : 'is-inactive'}`}
      style={{
        left: pos.x,
        top: pos.y,
        width,
        height: height,
        maxHeight: height ?? 'calc(100vh - 60px)',
        zIndex,
      }}
      onMouseDown={onFocus}
    >
      <div
        className="window-titlebar"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        <button
          className="window-close"
          aria-label="Close"
          onClick={(e) => {
            e.stopPropagation()
            onClose()
          }}
        />
        <div className="window-title">{title}</div>
        <span className="window-spacer" />
      </div>
      <div className="window-body">{children}</div>
    </div>
  )
}
