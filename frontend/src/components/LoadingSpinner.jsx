import { LoaderCircle } from 'lucide-react'

function LoadingSpinner({ title = 'Loading', description, className = '' }) {
  return (
    <section aria-busy="true" aria-live="polite" className={`state-panel loading-state ${className}`.trim()}>
      <span className="state-icon state-icon-loading">
        <LoaderCircle aria-hidden="true" className="spin" size={24} />
      </span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </section>
  )
}

export default LoadingSpinner
