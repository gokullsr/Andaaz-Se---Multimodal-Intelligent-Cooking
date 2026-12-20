import { Check, Leaf, Sparkles } from 'lucide-react'

function IngredientList({ ingredients, title = 'What you’ll need', note = 'A little prep makes the cooking feel easy.' }) {
  const hasIngredients = ingredients.length > 0

  return (
    <aside className="ingredients-panel">
      <div className="recipe-section-title">
        <span className="section-icon"><Leaf aria-hidden="true" size={19} /></span>
        <div><p className="eyebrow">Gather around</p><h2>{title}</h2></div>
      </div>
      <p className="serving-note">
        {hasIngredients ? note : 'No ingredients have been saved for this recipe yet.'}
      </p>
      {hasIngredients && (
        <>
          <ul className="ingredient-list">
            {ingredients.map((ingredient, index) => (
              <li key={`${ingredient.name}-${index}`}>
                <span className="ingredient-check"><Check aria-hidden="true" size={13} /></span>
                <span className="ingredient-name">
                  <span>{ingredient.name}</span>
                  {ingredient.notes && <small className="ingredient-notes">{ingredient.notes}</small>}
                </span>
                {ingredient.amount && <strong>{ingredient.amount}</strong>}
              </li>
            ))}
          </ul>
          <div className="ingredient-tip">
            <Sparkles aria-hidden="true" size={16} />
            <p><strong>Small prep, happy cooking.</strong> Chop and measure everything before you turn on the stove.</p>
          </div>
        </>
      )}
    </aside>
  )
}

export default IngredientList
