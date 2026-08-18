import { useState } from 'react'
import { blog } from '../../data/portfolio'
import Photo from '../Photo'
import Prose from '../Prose'

export default function BlogWindow() {
  const [openIdx, setOpenIdx] = useState<number | null>(null)

  if (openIdx !== null) {
    const post = blog[openIdx]
    return (
      <>
        <button className="back-btn" onClick={() => setOpenIdx(null)}>
          ← Back
        </button>
        <div className="blog-date">{post.date}</div>
        <h2 className="blog-title" style={{ fontSize: 14 }}>
          {post.title}
        </h2>
        <Prose>{post.body}</Prose>

        {post.link && (
          <a
            className="post-link"
            href={post.link.url}
            target="_blank"
            rel="noreferrer"
          >
            ▶ {post.link.label}
          </a>
        )}

        {post.photos?.map((ph, i) => (
          <Photo
            key={ph.src || `slot-${i}`}
            {...ph}
            slot={ph.src ? undefined : `public/img/ — photo ${i + 1}`}
          />
        ))}
      </>
    )
  }

  return (
    <>
      <div className="list-meta">Notes from the desk · {blog.length} entries.</div>
      <div className="blog-list">
        {blog.map((p, i) => (
          <div className="blog-card" key={p.title} onClick={() => setOpenIdx(i)}>
            <div className="blog-date">{p.date}</div>
            <h3 className="blog-title">{p.title}</h3>
            <p className="blog-snippet">{p.snippet}</p>
          </div>
        ))}
      </div>
    </>
  )
}
