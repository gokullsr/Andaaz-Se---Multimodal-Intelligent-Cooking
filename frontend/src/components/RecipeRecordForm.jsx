import { BookmarkPlus } from 'lucide-react'
import { useState } from 'react'
import { createRecipe } from '../services/recipeService'
import { getApiErrorMessage } from '../services/apiClient'
import ErrorMessage from './ErrorMessage'

function RecipeRecordForm({ onCreated }) {
  const [recipeName, setRecipeName] = useState('')
  const [originalVideoKey, setOriginalVideoKey] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()
    const trimmedName = recipeName.trim()
    const trimmedVideoKey = originalVideoKey.trim()

    if (!trimmedName || !trimmedVideoKey) {
      setError('Enter a recipe name and an existing video key.')
      return
    }

    setIsSubmitting(true)
    setError('')
    setSuccess('')

    try {
      const recipe = await createRecipe({
        recipeName: trimmedName,
        originalVideoKey: trimmedVideoKey,
      })
      setRecipeName('')
      setOriginalVideoKey('')
      setSuccess(`Saved “${recipe.recipeName}” to your recipe book.`)
      await onCreated(recipe)
    } catch (requestError) {
      setError(getApiErrorMessage(requestError))
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form className="recipe-create-form" onSubmit={handleSubmit}>
      <div className="recipe-create-form-heading">
        <span className="section-icon section-icon-orange">
          <BookmarkPlus aria-hidden="true" size={19} />
        </span>
        <div>
          <p className="eyebrow">Save a recipe record</p>
          <h2>Add to your recipe book</h2>
        </div>
      </div>
      <p className="recipe-create-form-note">
        This saves recipe metadata only. It does not upload a video or generate recipe content.
        Enter a real video key already provided by your storage system.
      </p>
      <div className="recipe-record-fields">
        <label className="recipe-form-field">
          <span>Recipe name</span>
          <input
            autoComplete="off"
            maxLength={200}
            onChange={(event) => setRecipeName(event.target.value)}
            placeholder="For example, Gajar Ka Halwa"
            required
            value={recipeName}
          />
        </label>
        <label className="recipe-form-field">
          <span>Existing video key</span>
          <input
            autoComplete="off"
            maxLength={1024}
            onChange={(event) => setOriginalVideoKey(event.target.value)}
            placeholder="Enter a real stored video key"
            required
            value={originalVideoKey}
          />
        </label>
      </div>
      {error && <ErrorMessage message={error} variant="inline" />}
      {success && <p className="api-success-message" role="status">{success}</p>}
      <button className="button recipe-create-submit" disabled={isSubmitting} type="submit">
        <BookmarkPlus aria-hidden="true" size={17} />
        {isSubmitting ? 'Saving recipe…' : 'Save recipe record'}
      </button>
    </form>
  )
}

export default RecipeRecordForm
