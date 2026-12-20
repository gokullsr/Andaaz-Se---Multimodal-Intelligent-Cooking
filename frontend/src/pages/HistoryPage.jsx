import { BookOpen, RefreshCw, Search, Trash2 } from 'lucide-react'
import { useCallback, useEffect, useMemo, useState } from 'react'
import EmptyState from '../components/EmptyState'
import ErrorMessage from '../components/ErrorMessage'
import LoadingSpinner from '../components/LoadingSpinner'
import PageIntro from '../components/PageIntro'
import RecipeCard from '../components/RecipeCard'
import RecipeRecordForm from '../components/RecipeRecordForm'
import { deleteRecipe, getRecipes } from '../services/recipeService'
import { getApiErrorMessage } from '../services/apiClient'

function HistoryPage() {
  const [recipes, setRecipes] = useState([])
  const [query, setQuery] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [loadError, setLoadError] = useState('')
  const [actionError, setActionError] = useState('')
  const [notice, setNotice] = useState('')
  const [deletingId, setDeletingId] = useState('')

  const fetchRecipes = useCallback(async () => {
    try {
      const savedRecipes = await getRecipes()
      setRecipes(savedRecipes)
      setLoadError('')
    } catch (error) {
      setLoadError(getApiErrorMessage(error))
    } finally {
      setIsLoading(false)
    }
  }, [])

  const refreshRecipes = useCallback(async () => {
    setIsLoading(true)
    setLoadError('')
    await fetchRecipes()
  }, [fetchRecipes])

  useEffect(() => {
    let isActive = true

    getRecipes()
      .then((savedRecipes) => {
        if (!isActive) return
        setRecipes(savedRecipes)
        setLoadError('')
      })
      .catch((error) => {
        if (isActive) setLoadError(getApiErrorMessage(error))
      })
      .finally(() => {
        if (isActive) setIsLoading(false)
      })

    return () => {
      isActive = false
    }
  }, [])

  const filteredRecipes = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase()
    if (!normalizedQuery) return recipes

    return recipes.filter((recipe) => recipe.recipeName?.toLocaleLowerCase().includes(normalizedQuery))
  }, [query, recipes])

  async function handleDelete(recipe) {
    const recipeId = recipe._id
    setDeletingId(recipeId)
    setActionError('')
    setNotice('')

    try {
      await deleteRecipe(recipeId)
      setRecipes((currentRecipes) => currentRecipes.filter((item) => item._id !== recipeId))
      setNotice(`Deleted “${recipe.recipeName}”.`)
      await refreshRecipes()
    } catch (error) {
      setActionError(getApiErrorMessage(error))
    } finally {
      setDeletingId('')
    }
  }

  async function handleCreated() {
    setNotice('')
    await refreshRecipes()
  }

  return (
    <div className="page-container history-page">
      <PageIntro
        description="A little collection of the recipe records saved to your recipe book."
        eyebrow="Your personal recipe book"
        title="Recipes to come back to."
      />

      <RecipeRecordForm onCreated={handleCreated} />

      <div className="history-toolbar">
        <div className="history-count">
          <BookOpen aria-hidden="true" size={17} />
          <span>
            {isLoading
              ? 'Loading saved recipes'
              : loadError
                ? 'Recipe history unavailable'
                : `${recipes.length} saved ${recipes.length === 1 ? 'recipe' : 'recipes'}`}
          </span>
        </div>
        <div className="history-controls">
          <label className="history-search">
            <Search aria-hidden="true" size={17} />
            <input
              aria-label="Search recipes"
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search your recipes"
              type="search"
              value={query}
            />
          </label>
          <button
            aria-label="Refresh recipe history"
            className="button button-secondary history-refresh"
            disabled={isLoading}
            onClick={refreshRecipes}
            type="button"
          >
            <RefreshCw aria-hidden="true" className={isLoading ? 'spin' : ''} size={16} />
            Refresh
          </button>
        </div>
      </div>

      {actionError && <ErrorMessage message={actionError} variant="inline" />}
      {notice && <p className="api-success-message" role="status">{notice}</p>}

      {isLoading ? (
        <LoadingSpinner
          description="Fetching saved recipe records from the backend."
          title="Finding your recipes"
        />
      ) : loadError ? (
        <ErrorMessage
          message={loadError}
          onRetry={refreshRecipes}
          title="We couldn’t load your recipes"
        />
      ) : filteredRecipes.length === 0 ? (
        <EmptyState
          description={query
            ? `No saved recipes match “${query}”.`
            : 'No recipe records are saved yet. Add a record above using a real, existing video key. This does not upload a video or generate AI results.'}
          icon={query ? Search : BookOpen}
          title={query ? 'No recipes found' : 'Your recipe book starts here'}
        />
      ) : (
        <div className="history-recipe-grid">
          {filteredRecipes.map((recipe) => (
            <div className="history-recipe-item" key={recipe._id}>
              <RecipeCard recipe={recipe} />
              <button
                className="history-delete-button"
                disabled={deletingId === recipe._id}
                onClick={() => handleDelete(recipe)}
                type="button"
              >
                <Trash2 aria-hidden="true" size={15} />
                {deletingId === recipe._id ? 'Deleting…' : 'Delete recipe'}
              </button>
            </div>
          ))}
        </div>
      )}

      <p className="history-integration-note">
        Recipe records are saved through the backend. Video uploads and AI-generated recipe content are not connected yet.
      </p>
    </div>
  )
}

export default HistoryPage
