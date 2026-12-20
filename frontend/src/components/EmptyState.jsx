import { BookOpen } from 'lucide-react'
import ButtonLink from './ButtonLink'

function EmptyState({
  title = 'Nothing here yet',
  description,
  icon: Icon = BookOpen,
  actionLabel,
  actionTo,
  className = '',
}) {
  return (
    <section className={`state-panel empty-state ${className}`.trim()}>
      <span className="state-icon">
        <Icon aria-hidden="true" size={24} />
      </span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
      {actionLabel && actionTo && (
        <ButtonLink className="button-secondary" to={actionTo}>
          {actionLabel}
        </ButtonLink>
      )}
    </section>
  )
}

export default EmptyState
