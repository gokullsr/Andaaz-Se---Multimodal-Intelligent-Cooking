import { ArrowUpRight, CookingPot, Clock3, Languages, UsersRound } from 'lucide-react'
import { Link } from 'react-router-dom'

function RecipeCard({ recipe }) {
  const recipeId = recipe.id || recipe._id
  const title = recipe.title || recipe.recipeName || 'Untitled recipe'
  const image = recipe.image || recipe.cookingImages?.[0]?.url
  const category = recipe.category || (recipe.isDemo ? '' : 'Saved recipe')
  const description = recipe.description
    || (recipe.status ? `Processing status: ${recipe.status.replaceAll('_', ' ')}` : '')

  return (
    <Link aria-label={`View ${title}`} className="recipe-card" to={`/recipes/${recipeId}`}>
      <div className="recipe-card-image-wrap">
        {image
          ? <img alt={title} className="recipe-card-image" loading="lazy" src={image} />
          : (
            <div aria-label="No cooking image saved" className="recipe-card-image-placeholder">
              <CookingPot aria-hidden="true" size={32} />
              <span>No cooking image saved</span>
            </div>
          )}
        {recipe.isDemo && <span className="demo-badge">Demo data</span>}
      </div>
      <div className="recipe-card-content">
        {category && <p className="recipe-card-category">{category}</p>}
        <h3>{title}</h3>
        {description && <p>{description}</p>}
        <div className="recipe-card-meta">
          {recipe.isDemo
            ? (
              <>
                <span><Clock3 aria-hidden="true" size={15} /> {recipe.duration}</span>
                <span><UsersRound aria-hidden="true" size={15} /> {recipe.servings} servings</span>
              </>
            )
            : (
              <>
                {recipe.status && <span>{recipe.status.replaceAll('_', ' ')}</span>}
                {recipe.language && recipe.language !== 'und' && (
                  <span><Languages aria-hidden="true" size={15} /> {recipe.language}</span>
                )}
              </>
            )}
          <ArrowUpRight aria-hidden="true" className="recipe-card-arrow" size={18} />
        </div>
      </div>
    </Link>
  )
}

export default RecipeCard
