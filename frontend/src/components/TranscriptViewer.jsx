import { AudioLines, ChevronDown } from 'lucide-react'

function TranscriptViewer({ segments = [], isDemo = false, title = 'Spoken instructions' }) {
  const transcriptSegments = typeof segments === 'string'
    ? (segments.trim() ? [{ text: segments }] : [])
    : segments

  if (transcriptSegments.length === 0) return null

  return (
    <details className="transcript-viewer">
      <summary>
        <span className="transcript-icon"><AudioLines aria-hidden="true" size={18} /></span>
        <span className="transcript-heading">
          <strong>{title}</strong>
          <small>{isDemo ? 'Illustrative demo transcript' : 'Transcript'}</small>
        </span>
        {isDemo && <span className="demo-badge">Demo</span>}
        <ChevronDown aria-hidden="true" className="transcript-chevron" size={18} />
      </summary>
      {isDemo && <p className="transcript-disclaimer">Sample text only—not transcribed from an uploaded video.</p>}
      <ol className="transcript-segments">
        {transcriptSegments.map((segment, index) => (
          <li key={`${segment.time || 'segment'}-${index}`}>
            {segment.time && <time>{segment.time}</time>}
            <p>{segment.text}</p>
          </li>
        ))}
      </ol>
    </details>
  )
}

export default TranscriptViewer
