import { useState } from 'react'
import { events } from '../../data/portfolio'
import Photo from '../Photo'
import Prose from '../Prose'

const MIN_WORDS = 300
const MAX_WORDS = 500

function countWords(text: string) {
  return text.trim() ? text.trim().split(/\s+/).length : 0
}

export default function EventsWindow() {
  const [openIdx, setOpenIdx] = useState<number | null>(null)

  if (openIdx !== null) {
    const ev = events[openIdx]
    const words = countWords(ev.reflection)
    const ok = words >= MIN_WORDS && words <= MAX_WORDS

    return (
      <>
        <button className="back-btn" onClick={() => setOpenIdx(null)}>
          ← Back
        </button>

        <div className="blog-date">
          {[ev.date, ev.venue].filter(Boolean).join(' · ') || 'date & venue to add'}
        </div>
        <h2 className="blog-title" style={{ fontSize: 14 }}>
          {ev.name || `Event ${openIdx + 1}`}
        </h2>

        {(ev.speaker || ev.topic) && (
          <dl className="kv" style={{ marginBottom: 10 }}>
            {ev.speaker && (
              <>
                <dt>Speaker</dt>
                <dd>{ev.speaker}</dd>
              </>
            )}
            {ev.topic && (
              <>
                <dt>Topic</dt>
                <dd>{ev.topic}</dd>
              </>
            )}
          </dl>
        )}

        {ev.reflection ? (
          <Prose>{ev.reflection}</Prose>
        ) : (
          <div className="draft-note">
            Reflection not written yet — {MIN_WORDS}–{MAX_WORDS} words required.
          </div>
        )}

        <div className={`word-count ${ok ? 'is-ok' : 'is-off'}`}>
          {words} words · target {MIN_WORDS}–{MAX_WORDS} {ok ? '✓' : '✗'}
        </div>

        {ev.photos.map((ph, i) => (
          <Photo
            key={ph.src || `slot-${i}`}
            {...ph}
            slot={ph.src ? undefined : `public/img/event-${openIdx + 1}.jpg`}
          />
        ))}
      </>
    )
  }

  const done = events.filter((e) => {
    const w = countWords(e.reflection)
    return e.name && w >= MIN_WORDS && w <= MAX_WORDS
  }).length

  return (
    <>
      <div className="list-meta">
        Events attended in person · {done}/{events.length} write-ups finished.
      </div>
      <div className="blog-list">
        {events.map((ev, i) => {
          const words = countWords(ev.reflection)
          const ok = words >= MIN_WORDS && words <= MAX_WORDS
          return (
            <div className="blog-card" key={i} onClick={() => setOpenIdx(i)}>
              <div className="blog-date">
                {[ev.date, ev.venue].filter(Boolean).join(' · ') || 'date & venue to add'}
              </div>
              <h3 className="blog-title">{ev.name || `Event ${i + 1}`}</h3>
              <p className="blog-snippet">
                {ev.topic || (ev.speaker ? `With ${ev.speaker}` : 'No details yet.')}
              </p>
              <div className={`word-count ${ok ? 'is-ok' : 'is-off'}`}>
                {words} words {ok ? '✓' : '✗'}
              </div>
            </div>
          )
        })}
      </div>
    </>
  )
}
