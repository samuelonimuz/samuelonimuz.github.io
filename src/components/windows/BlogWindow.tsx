import { useState } from 'react'
import { blog } from '../../data/portfolio'

export default function BlogWindow() {
  const [openIdx, setOpenIdx] = useState<number | null>(null)

  if (openIdx !== null) {
    const post = blog[openIdx]
    return (
      <>
        <button
          onClick={() => setOpenIdx(null)}
          style={{
            border: '1px solid #000',
            background: '#fff',
            padding: '2px 8px',
            fontSize: 10,
            fontFamily: 'inherit',
            marginBottom: 10,
          }}
        >
          ← Back
        </button>
        <div className="blog-date">{post.date}</div>
        <h2 className="blog-title" style={{ fontSize: 14 }}>
          {post.title}
        </h2>
        <pre
          style={{
            fontFamily: 'var(--font-geneva)',
            fontSize: 14,
            whiteSpace: 'pre-wrap',
            margin: 0,
            lineHeight: 1.5,
          }}
        >
          {post.body}
        </pre>
      </>
    )
  }

  return (
    <>
      <div style={{ fontSize: 11, marginBottom: 10, color: '#444' }}>
        Notes from the desk · {blog.length} entries.
      </div>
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
