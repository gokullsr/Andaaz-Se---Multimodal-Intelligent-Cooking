function TraditionalWordExplanation({ term, explanation, time }) {
  if (!term || !explanation) return null

  return (
    <div className="expression-note">
      <span aria-hidden="true" className="expression-mark">“</span>
      <div>
        <p><strong>{term}</strong><br />{explanation}</p>
        {time && <time className="expression-timestamp">{time}</time>}
      </div>
    </div>
  )
}

export default TraditionalWordExplanation
