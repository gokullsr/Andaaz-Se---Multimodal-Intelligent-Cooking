import { AlertCircle } from 'lucide-react'

function ErrorMessage({ title, message, onRetry, className = '', variant = 'panel' }) {
  if (variant === 'inline') {
    return (
      <div aria-live="assertive" className={`error-message error-message-inline ${className}`.trim()} role="alert">
        <AlertCircle aria-hidden="true" size={17} />
        <span>{message}</span>
      </div>
    )
  }

  return (
    <section aria-live="assertive" className={`state-panel error-state ${className}`.trim()} role="alert">
      <span className="state-icon state-icon-error">
        <AlertCircle aria-hidden="true" size={24} />
      </span>
      <h2>{title}</h2>
      <p>{message}</p>
      {onRetry && (
        <button className="button button-secondary" onClick={onRetry} type="button">
          Try again
        </button>
      )}
    </section>
  )
}

export default ErrorMessage
