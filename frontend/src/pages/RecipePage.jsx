import { ArrowLeft, ArrowUpRight, Clock3, Leaf, Play, Sparkles, UsersRound } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import CookingImageGallery from '../components/CookingImageGallery'
import IngredientList from '../components/IngredientList'
import RecipeStep from '../components/RecipeStep'
import TranscriptViewer from '../components/TranscriptViewer'
import demoRecipe from '../data/demoRecipe'
import SavedRecipePage from './SavedRecipePage'

function DemoRecipePage() {
  const recipe = demoRecipe
  const cookingImages = recipe.steps.map((step) => ({
    alt: `Demo visual for ${step.title.toLowerCase()}`,
    src: step.image,
    time: step.time,
    title: step.title,
  }))

  return (
    <article className="recipe-page">
      <div className="recipe-topbar page-container">
        <Link className="back-link" to="/"><ArrowLeft aria-hidden="true" size={16} /> Back home</Link>
        <span className="demo-badge demo-badge-inline"><Sparkles aria-hidden="true" size={13} /> Demo preview</span>
      </div>
      <section className="recipe-hero page-container">
        <div className="recipe-hero-copy">
          <p className="eyebrow">{recipe.category}</p>
          <h1>{recipe.title}</h1>
          <p className="recipe-hero-description">{recipe.description}</p>
          <div className="recipe-meta">
            <span><Clock3 aria-hidden="true" size={16} /> {recipe.duration}</span>
            <span><UsersRound aria-hidden="true" size={16} /> Serves {recipe.servings}</span>
            <span><Leaf aria-hidden="true" size={16} /> {recipe.difficulty}</span>
          </div>
          <div className="demo-warning">
            <Sparkles aria-hidden="true" size={16} />
            <p><strong>Sample recipe for UI preview.</strong> This content is demo data—not generated from an uploaded video.</p>
          </div>
        </div>
        <div className="recipe-hero-image">
          <img alt={`Demo image for ${recipe.title}`} src={recipe.image} />
          <span className="image-time-tag"><Play aria-hidden="true" fill="currentColor" size={12} /> Paired with sample video moments</span>
        </div>
      </section>

      <CookingImageGallery images={cookingImages} isDemo={recipe.isDemo} />

      <div className="recipe-body page-container">
        <IngredientList ingredients={recipe.ingredients} />
        <section className="instructions-panel">
          <div className="recipe-section-title">
            <span className="section-icon section-icon-orange"><Play aria-hidden="true" size={17} /></span>
            <div><p className="eyebrow">Take it one step at a time</p><h2>Let’s make it together</h2></div>
          </div>
          <p className="serving-note">Follow the sample steps at your own pace. Timestamps and transcript are illustrative demo data.</p>
          <TranscriptViewer isDemo={recipe.isDemo} segments={recipe.transcript} />
          <ol className="instruction-list">
            {recipe.steps.map((step, index) => (
              <RecipeStep index={index} key={step.time} step={step} total={recipe.steps.length} />
            ))}
          </ol>
          <div className="recipe-finish">
            <span className="finish-icon"><Leaf aria-hidden="true" size={20} /></span>
            <div><strong>That’s a bowl of Gajar Ka Halwa.</strong><p>Serve warm, and enjoy the gentle fragrance of cardamom.</p></div>
            <ArrowUpRight aria-hidden="true" size={17} />
          </div>
        </section>
      </div>
      <div className="recipe-bottom-cta">
        <p>Have a video of your own?</p>
        <Link className="button" to="/upload">Make your own recipe <ArrowUpRight aria-hidden="true" size={16} /></Link>
      </div>
    </article>
  )
}

function RecipePage() {
  const { recipeId } = useParams()

  return recipeId === demoRecipe.id
    ? <DemoRecipePage />
    : <SavedRecipePage key={recipeId} recipeId={recipeId} />
}

export default RecipePage
