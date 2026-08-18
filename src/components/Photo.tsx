import type { Photo as PhotoData } from '../data/portfolio'

type Props = PhotoData & {
  /** Short hint shown inside the empty frame, e.g. "public/img/event-1.jpg". */
  slot?: string
  /** 'screenshot' keeps UI captures readable instead of crushing them to grey. */
  variant?: 'photo' | 'screenshot'
}

/**
 * A System 7 style photo frame. When `src` is empty it draws a dithered
 * placeholder instead of a broken image, so unfilled slots still look
 * deliberate on the desktop.
 */
export default function Photo({
  src,
  caption,
  alt = '',
  slot,
  variant = 'photo',
}: Props) {
  return (
    <figure className="photo">
      {src ? (
        <div className="photo-frame">
          <img
            className={`photo-img photo-img--${variant}`}
            src={src}
            alt={alt || caption || ''}
          />
        </div>
      ) : (
        <div className="photo-frame photo-empty">
          <div className="photo-empty-mark">▨</div>
          <div className="photo-empty-label">PHOTO SLOT</div>
          {slot && <div className="photo-empty-hint">{slot}</div>}
        </div>
      )}
      {caption && <figcaption className="photo-caption">{caption}</figcaption>}
    </figure>
  )
}
