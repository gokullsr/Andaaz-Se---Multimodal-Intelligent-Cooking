import { ArrowLeft, AudioLines, CircleDot, Languages, Leaf, Play, Sparkles } from 'lucide-react'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import CookingImageGallery from '../components/CookingImageGallery'
import ErrorMessage from '../components/ErrorMessage'
import IngredientList from '../components/IngredientList'
import LoadingSpinner from '../components/LoadingSpinner'
import RecipeStep from '../components/RecipeStep'
import TraditionalWordExplanation from '../components/TraditionalWordExplanation'
import TranscriptViewer from '../components/TranscriptViewer'
import { getApiErrorMessage } from '../services/apiClient'
import { getRecipe } from '../services/recipeService'
import formatTimestamp from '../utils/formatTimestamp'

function SavedRecipePage({ recipeId }) {
  const [recipe, setRecipe] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [loadError, setLoadError] = useState(null)

  const fetchRecipe = useCallback(async () => {
    try {
      const savedRecipe = await getRecipe(recipeId)
      setRecipe(savedRecipe)
      setLoadError(null)
    } catch (error) {
      setLoadError(error)
    } finally {
      setIsLoading(false)
    }
  }, [recipeId])

  const loadRecipe = useCallback(async () => {
    setIsLoading(true)
    setLoadError(null)
    await fetchRecipe()
  }, [fetchRecipe])

  useEffect(() => {
    let isActive = true

    getRecipe(recipeId)
      .then((savedRecipe) => {
        if (!isActive) return
        setRecipe(savedRecipe)
        setLoadError(null)
      })
      .catch((error) => {
        if (isActive) setLoadError(error)
      })
      .finally(() => {
        if (isActive) setIsLoading(false)
      })

    return () => {
      isActive = false
    }
  }, [recipeId])

  const ingredients = useMemo(
    () => (Array.isArray(recipe?.ingredients) ? recipe.ingredients : []),
    [recipe],
  )
  const steps = useMemo(
    () => (Array.isArray(recipe?.steps) ? [...recipe.steps].sort((a, b) => a.order - b.order) : []),
    [recipe],
  )
  const cookingImages = useMemo(
    () => (Array.isArray(recipe?.cookingImages) ? recipe.cookingImages : [])
      .filter((image) => image?.url)
      .map((image) => ({
        ...image,
        time: formatTimestamp(image.timestampSeconds),
        title: image.description || 'Cooking moment',
      })),
    [recipe],
  )
  const traditionalExpressions = useMemo(
    () => (Array.isArray(recipe?.traditionalExpressions) ? recipe.traditionalExpressions : []),
    [recipe],
  )

  if (isLoading) {
    return (
      <div className="page-container recipe-detail-state">
        <LoadingSpinner description="Loading the saved recipe from the backend." title="Opening your recipe" />
      </div>
    )
  }

  if (loadError) {
    const isMissing = loadError.response?.status === 404

    return (
      <div className="page-container recipe-detail-state">
        <ErrorMessage
          message={getApiErrorMessage(loadError)}
          onRetry={loadRecipe}
          title={isMissing ? 'Recipe not found' : 'We couldn’t load this recipe'}
        />
        <Link className="back-link recipe-detail-back" to="/history">
          <ArrowLeft aria-hidden="true" size={16} /> Back to recipe history
        </Link>
      </div>
    )
  }

  if (!recipe) {
    return null
  }

  const transcript = typeof recipe.transcript === 'string' ? recipe.transcript : ''
  const heroImage = cookingImages[0]
  const statusLabel = recipe.status?.replaceAll('_', ' ') || 'status unavailable'

  return (
    <article className="recipe-page">
      <div className="recipe-topbar page-container">
        <Link className="back-link" to="/history"><ArrowLeft aria-hidden="true" size={16} /> Back to recipes</Link>
        <span className="saved-recipe-status"><CircleDot aria-hidden="true" size={13} /> {statusLabel}</span>
      </div>

      <section className="recipe-hero page-container">
        <div className="recipe-hero-copy">
          <p className="eyebrow">Saved recipe record</p>
          <h1>{recipe.recipeName || 'Untitled recipe'}</h1>
          <p className="recipe-hero-description">
            This page shows the information currently saved for this recipe. No missing recipe details are generated.
          </p>
          <div className="recipe-meta">
            <span><CircleDot aria-hidden="true" size={16} /> {statusLabel}</span>
            {recipe.language && recipe.language !== 'und' && (
              <span><Languages aria-hidden="true" size={16} /> {recipe.language}</span>
            )}
          </div>
          <div className="saved-recipe-notice">
            <Sparkles aria-hidden="true" size={16} />
            <p>Recipe details below reflect saved backend data only. Video upload and AI processing are not connected.</p>
          </div>
        </div>
        <div className={`recipe-hero-image${heroImage ? '' : ' recipe-hero-image-empty'}`}>
          {heroImage
            ? <img alt={heroImage.title} src={heroImage.url} />
            : (
              <div>
                <Leaf aria-hidden="true" size={32} />
                <span>No cooking images saved</span>
              </div>
            )}
          {heroImage && heroImage.time && (
            <span className="image-time-tag"><Play aria-hidden="true" fill="currentColor" size={12} /> {heroImage.time}</span>
          )}
        </div>
      </section>

      <CookingImageGallery images={cookingImages} title="Cooking images saved with this recipe" />

      <div className="recipe-body page-container">
        <IngredientList ingredients={ingredients} note="Ingredients saved for this recipe record." />
        <section className="instructions-panel">
          <div className="recipe-section-title">
            <span className="section-icon section-icon-orange"><Play aria-hidden="true" size={17} /></span>
            <div><p className="eyebrow">Saved cooking instructions</p><h2>Recipe steps</h2></div>
          </div>
          <p className="serving-note">
            {steps.length
              ? 'These are the steps currently saved in the recipe record.'
              : 'No cooking steps have been saved for this recipe yet.'}
          </p>
          {transcript && <TranscriptViewer segments={transcript} title="Saved transcript" />}
          {steps.length > 0 && (
            <ol className="instruction-list">
              {steps.map((step, index) => (
                <RecipeStep
                  index={index}
                  key={`${step.order || index}-${step.instruction}`}
                  step={{
                    ...step,
                    title: `Step ${step.order || index + 1}`,
                    time: formatTimestamp(step.timestampSeconds),
                    cue: step.visualCheckpoint,
                  }}
                  total={steps.length}
                />
              ))}
            </ol>
          )}
          {traditionalExpressions.length > 0 && (
            <section aria-label="Traditional expressions" className="saved-expressions">
              <div className="recipe-section-title">
                <span className="section-icon"><AudioLines aria-hidden="true" size={18} /></span>
                <div><p className="eyebrow">Kitchen language</p><h2>Traditional expressions</h2></div>
              </div>
              {traditionalExpressions.map((expression, index) => (
                <TraditionalWordExplanation
                  explanation={expression.explanation}
                  key={`${expression.term}-${index}`}
                  term={expression.term}
                  time={formatTimestamp(expression.timestampSeconds)}
                />
              ))}
            </section>
          )}
        </section>
      </div>
    </article>
  )
}

export default SavedRecipePage
