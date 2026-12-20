import { Eye, Play } from 'lucide-react'
import TraditionalWordExplanation from './TraditionalWordExplanation'

function RecipeStep({ step, index, total }) {
  return (
    <li className="instruction-step">
      <div className="instruction-step-marker">
        <span>{String(index + 1).padStart(2, '0')}</span>
        {index !== total - 1 && <i />}
      </div>
      <div className="instruction-step-content">
        <div className="step-title-row">
          <h3>{step.title || `Step ${index + 1}`}</h3>
          {step.time && (
            <span className="timestamp">
              <Play aria-hidden="true" fill="currentColor" size={10} /> {step.time}
            </span>
          )}
        </div>
        <p>{step.instruction}</p>
        {step.cue && (
          <div className="visual-checkpoint">
            <span className="checkpoint-icon"><Eye aria-hidden="true" size={16} /></span>
            <p><strong>Look for:</strong> {step.cue}</p>
          </div>
        )}
        <TraditionalWordExplanation explanation={step.explanation} term={step.traditionalTerm} />
      </div>
    </li>
  )
}

export default RecipeStep
