import { useCallback, useEffect, useRef, useState } from 'react'
import type { Photo as PhotoData } from '../data/portfolio'

/**
 * A swipeable strip of screenshots. Scroll-snap does the real work, so a touch
 * swipe, a trackpad flick and the arrow buttons all land on the same frame —
 * no drag maths, no dependency.
 */
export default function Gallery({
  photos,
  variant = 'screenshot',
}: {
  photos: PhotoData[]
  variant?: 'photo' | 'screenshot'
}) {
  const track = useRef<HTMLDivElement>(null)
  const [index, setIndex] = useState(0)

  const onScroll = useCallback(() => {
    const el = track.current
    if (!el) return
    const i = Math.round(el.scrollLeft / el.clientWidth)
    setIndex(Math.min(photos.length - 1, Math.max(0, i)))
  }, [photos.length])

  useEffect(() => {
    const el = track.current
    if (!el) return
    el.addEventListener('scroll', onScroll, { passive: true })
    return () => el.removeEventListener('scroll', onScroll)
  }, [onScroll])

  function go(to: number) {
    const el = track.current
    if (!el) return
    const clamped = Math.min(photos.length - 1, Math.max(0, to))
    el.scrollTo({ left: clamped * el.clientWidth, behavior: 'smooth' })
    setIndex(clamped)
  }

  if (photos.length === 0) return null
  if (photos.length === 1) {
    const only = photos[0]
    return (
      <figure className="photo">
        <img
          className={`photo-img photo-img--${variant}`}
          src={only.src}
          alt={only.alt || only.caption || ''}
        />
        {only.caption && <figcaption className="photo-caption">{only.caption}</figcaption>}
      </figure>
    )
  }

  return (
    <div className="gallery">
      <div className="gallery-frame">
        <div className="gallery-track" ref={track}>
          {photos.map((p) => (
            <div className="gallery-slide" key={p.src}>
              <img
                className={`photo-img photo-img--${variant}`}
                src={p.src}
                alt={p.alt || p.caption || ''}
                draggable={false}
              />
            </div>
          ))}
        </div>

        <button
          className="gallery-arrow gallery-arrow--prev"
          onClick={() => go(index - 1)}
          disabled={index === 0}
          aria-label="Previous image"
        >
          ‹
        </button>
        <button
          className="gallery-arrow gallery-arrow--next"
          onClick={() => go(index + 1)}
          disabled={index === photos.length - 1}
          aria-label="Next image"
        >
          ›
        </button>
      </div>

      <div className="gallery-foot">
        <div className="gallery-dots">
          {photos.map((p, i) => (
            <button
              key={p.src}
              className={`gallery-dot ${i === index ? 'is-on' : ''}`}
              onClick={() => go(i)}
              aria-label={`Image ${i + 1} of ${photos.length}`}
              aria-current={i === index ? 'true' : undefined}
            />
          ))}
        </div>
        <div className="gallery-caption">
          {photos[index]?.caption}
          <span className="gallery-count">
            {index + 1} / {photos.length}
          </span>
        </div>
      </div>
    </div>
  )
}
