/**
 * Joins the hard-wrapped lines of a paragraph back into one flowing line, so the
 * window — not the source file — decides where text breaks. Blank lines still
 * separate paragraphs, and blocks that start with a bullet keep their own line
 * breaks intact.
 */
function reflow(text: string) {
  return text
    .split(/\n{2,}/)
    .map((block) =>
      /^\s*[•◆*-]/m.test(block) ? block : block.replace(/\n[ \t]*/g, ' ')
    )
    .join('\n\n')
    .trim()
}

export default function Prose({ children }: { children: string }) {
  return <pre className="post-body">{reflow(children)}</pre>
}
