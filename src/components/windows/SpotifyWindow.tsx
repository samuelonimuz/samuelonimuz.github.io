import { useEffect, useMemo, useState } from 'react'
import { spotify, type SpotifyItem } from '../../data/portfolio'

type Meta = { title?: string; cover?: string }

const cache: Record<string, Meta> = {}

async function fetchOembed(url: string): Promise<Meta | null> {
  if (cache[url]) return cache[url]
  try {
    const r = await fetch(
      `https://open.spotify.com/oembed?url=${encodeURIComponent(url)}`
    )
    if (!r.ok) return null
    const j = await r.json()
    const meta: Meta = { title: j.title, cover: j.thumbnail_url }
    cache[url] = meta
    return meta
  } catch {
    return null
  }
}

function Cassette() {
  return (
    <svg viewBox="0 0 200 90" className="cassette" aria-hidden>
      <rect x="2" y="2" width="196" height="86" fill="#fff" stroke="#000" />
      <rect x="2" y="2" width="196" height="10" fill="#000" />
      <rect x="14" y="22" width="172" height="40" fill="#fff" stroke="#000" />
      <text
        x="100"
        y="48"
        textAnchor="middle"
        fontFamily="Silkscreen, Chicago, sans-serif"
        fontSize="10"
        fill="#000"
      >
        SAMUEL.FM — SIDE A
      </text>
      <g className="reel">
        <circle cx="58" cy="42" r="11" fill="#fff" stroke="#000" />
        <circle cx="58" cy="42" r="3" fill="#000" />
        <line x1="58" y1="31" x2="58" y2="36" stroke="#000" />
        <line x1="58" y1="48" x2="58" y2="53" stroke="#000" />
        <line x1="47" y1="42" x2="52" y2="42" stroke="#000" />
        <line x1="64" y1="42" x2="69" y2="42" stroke="#000" />
      </g>
      <g className="reel reel-r">
        <circle cx="142" cy="42" r="11" fill="#fff" stroke="#000" />
        <circle cx="142" cy="42" r="3" fill="#000" />
        <line x1="142" y1="31" x2="142" y2="36" stroke="#000" />
        <line x1="142" y1="48" x2="142" y2="53" stroke="#000" />
        <line x1="131" y1="42" x2="136" y2="42" stroke="#000" />
        <line x1="148" y1="42" x2="153" y2="42" stroke="#000" />
      </g>
      <rect x="14" y="68" width="172" height="14" fill="#fff" stroke="#000" />
      <rect x="20" y="72" width="8" height="6" fill="#000" />
      <rect x="172" y="72" width="8" height="6" fill="#000" />
    </svg>
  )
}

function Disc() {
  return (
    <svg viewBox="0 0 64 64" className="disc" aria-hidden>
      <circle cx="32" cy="32" r="30" fill="#000" />
      <circle cx="32" cy="32" r="20" fill="#fff" stroke="#000" />
      <circle cx="32" cy="32" r="14" fill="#000" />
      <circle cx="32" cy="32" r="3" fill="#fff" />
    </svg>
  )
}

export default function SpotifyWindow() {
  const [enriched, setEnriched] = useState<Record<string, Meta>>({})
  const [selected, setSelected] = useState(0)

  useEffect(() => {
    const urls = [spotify.podcast.url, ...spotify.items.map((it) => it.url)]
    urls.filter(Boolean).forEach(async (url) => {
      const m = await fetchOembed(url)
      if (m) setEnriched((cur) => ({ ...cur, [url]: m }))
    })
  }, [])

  const tracks: (SpotifyItem & Meta)[] = useMemo(
    () =>
      spotify.items.map((it) => ({
        ...it,
        title: it.title ?? enriched[it.url]?.title,
        cover: it.cover ?? enriched[it.url]?.cover,
      })),
    [enriched]
  )

  const now = tracks[selected] ?? tracks[0]

  const podcastCover =
    spotify.podcast.cover || enriched[spotify.podcast.url]?.cover
  const podcastTitle =
    spotify.podcast.title || enriched[spotify.podcast.url]?.title

  return (
    <div className="player">
      {spotify.podcast.url && (
        <>
          <div className="section-h" style={{ marginTop: 0 }}>
            Podcast episode
          </div>
          <div className="podcast-pin">
            <div className="podcast-pin-cover">
              {podcastCover ? <img src={podcastCover} alt="" /> : <Disc />}
            </div>
            <div className="player-meta">
              <div className="podcast-pin-title">
                {podcastTitle || 'Podcast episode'}
              </div>
              <div className="player-artist">
                {[spotify.podcast.guest && `with ${spotify.podcast.guest}`, spotify.podcast.duration]
                  .filter(Boolean)
                  .join(' · ') || 'EPISODE'}
              </div>
              <a
                className="player-open"
                href={spotify.podcast.url}
                target="_blank"
                rel="noreferrer"
              >
                ▶ Listen on Spotify
              </a>
            </div>
          </div>
        </>
      )}

      <div className="player-deck">
        <Cassette />
      </div>

      <div className="player-display">
        <div className="player-tag">♫  NOW PLAYING</div>
        {!now && (
          <div className="draft-note">Nothing pinned on this side yet.</div>
        )}
        {now && (
          <div className="player-now">
            <div className="player-cover">
              {now.cover ? <img src={now.cover} alt="" /> : <Disc />}
            </div>
            <div className="player-meta">
              <div className="player-title">{now.title ?? '— loading —'}</div>
              <div className="player-artist">
                {now.artist ?? (now.type ? now.type.toUpperCase() : 'Spotify')}
              </div>
              <a
                className="player-open"
                href={now.url}
                target="_blank"
                rel="noreferrer"
              >
                ▶ Open in Spotify
              </a>
            </div>
          </div>
        )}
      </div>

      {tracks.length > 0 && (
        <>
          <div className="section-h" style={{ marginTop: 14 }}>
            Tracks · {tracks.length}
          </div>
          <ul className="player-list">
            {tracks.map((t, i) => (
              <li
                key={t.url}
                className={`player-row ${selected === i ? 'is-sel' : ''}`}
                onClick={() => setSelected(i)}
                onDoubleClick={() => window.open(t.url, '_blank')}
              >
                <div className="player-row-cover">
                  {t.cover ? <img src={t.cover} alt="" /> : <Disc />}
                </div>
                <div className="player-row-text">
                  <div className="player-row-title">
                    {t.title ?? '— loading from Spotify —'}
                  </div>
                  <div className="player-row-artist">
                    {t.artist ?? ''} {t.type ? `· ${t.type}` : ''}
                  </div>
                </div>
                <a
                  className="player-row-go"
                  href={t.url}
                  target="_blank"
                  rel="noreferrer"
                  onClick={(e) => e.stopPropagation()}
                >
                  ↗
                </a>
              </li>
            ))}
          </ul>
        </>
      )}

      {spotify.profileUrl && (
        <a
          className="player-profile"
          href={spotify.profileUrl}
          target="_blank"
          rel="noreferrer"
        >
          Visit {spotify.username ? `@${spotify.username}` : 'my profile'} on Spotify →
        </a>
      )}

      <div className="player-note">
        Audio is intentionally muted. This is a metadata-only view — open in
        Spotify to play.
      </div>
    </div>
  )
}
