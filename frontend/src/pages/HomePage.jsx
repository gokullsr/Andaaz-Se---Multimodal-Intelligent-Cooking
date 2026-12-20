import {
  ArrowDown,
  ArrowRight,
  Check,
  ChefHat,
  Eye,
  Heart,
  Languages,
  MessageCircle,
  Play,
  Sparkles,
  Volume2,
} from 'lucide-react'
import ButtonLink from '../components/ButtonLink'
import RecipeCard from '../components/RecipeCard'
import demoRecipe from '../data/demoRecipe'

const steps = [
  {
    number: '01',
    icon: Play,
    title: 'Choose a cooking video',
    description: 'Start with a recipe video you love—from your family group chat or a creator you follow.',
  },
  {
    number: '02',
    icon: Eye,
    title: 'We listen and look',
    description: 'Spoken directions and visible cooking cues come together, so no little detail gets missed.',
  },
  {
    number: '03',
    icon: Heart,
    title: 'Cook with confidence',
    description: 'Get clear steps, familiar phrases explained and visual cues to help you know what to look for.',
  },
]

const features = [
  {
    icon: Volume2,
    title: 'The words, made clear',
    description: 'Spoken instructions become simple, beginner-friendly steps without losing their warmth.',
  },
  {
    icon: Eye,
    title: 'The little things you can see',
    description: 'Visual checkpoints help make sense of cues like colour, texture and the right gentle simmer.',
  },
  {
    icon: Languages,
    title: 'Kitchen language, explained',
    description: 'Traditional expressions are translated into practical, easy-to-follow guidance.',
  },
]

function HomePage() {
  return (
    <>
      <section className="hero-section">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-dot" /> A fresh way to learn family recipes</p>
          <h1>Traditional cooking,<br /><span>understood step by step.</span></h1>
          <p className="hero-description">
            The best recipes are often passed down by watching. ANDAAZ SE turns
            cooking videos into calm, clear guidance you can actually cook from.
          </p>
          <div className="hero-actions">
            <ButtonLink to="/upload">
              Turn a video into a recipe <ArrowRight aria-hidden="true" size={17} />
            </ButtonLink>
            <a className="text-link" href="#how-it-works">
              See how it works <ArrowDown aria-hidden="true" size={15} />
            </a>
          </div>
          <div className="hero-note">
            <span className="hero-note-icon"><Check aria-hidden="true" size={15} /></span>
            Made for curious cooks, not just confident ones
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-photo">
            <img
              alt="A warm, homestyle Indian curry ready to share"
              src="https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=1400&q=90"
            />
            <div className="photo-caption">
              <span className="caption-play"><Play aria-hidden="true" fill="currentColor" size={13} /></span>
              <span><strong>From video</strong><small>to your own kitchen</small></span>
            </div>
          </div>
          <div className="floating-cue">
            <span className="cue-icon"><Eye aria-hidden="true" size={17} /></span>
            <span><strong>Look for a little sheen</strong><small>A visual cue from the recipe</small></span>
          </div>
          <span aria-hidden="true" className="hero-sunburst">✳</span>
        </div>
      </section>

      <section className="trust-strip" aria-label="What ANDAAZ SE brings together">
        <span>One video</span><i />
        <span>Two ways of learning</span><i />
        <span>More confidence at the stove</span>
      </section>

      <section className="problem-section section-pad">
        <div className="problem-copy">
          <p className="eyebrow">A familiar kitchen moment</p>
          <h2>“Add a little until it looks right.”<br /><em>But what does “right” look like?</em></h2>
        </div>
        <div className="problem-detail">
          <p>
            Cooking videos are full of wisdom—but fast edits, unmeasured
            ingredients and phrases like “cook till done” can leave a new cook
            guessing.
          </p>
          <p>
            ANDAAZ SE connects what the cook says with what’s happening in the
            pan, turning instinctive moments into helpful things to notice.
          </p>
        </div>
      </section>

      <section className="how-section section-pad" id="how-it-works">
        <div className="section-heading">
          <div>
            <p className="eyebrow">A little more clarity, at every step</p>
            <h2>From “I wonder how”<br />to “I’ve got this.”</h2>
          </div>
          <p>Family favourites, creator recipes and all the little kitchen
            cues that make them work—made easier to follow.</p>
        </div>
        <div className="steps-grid">
          {steps.map(({ number, icon: Icon, title, description }) => (
            <article className="step-card" key={number}>
              <div className="step-card-top">
                <span className="step-number">{number}</span>
                <span className="step-icon"><Icon aria-hidden="true" size={20} /></span>
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
              {number !== '03' && <span aria-hidden="true" className="step-connector" />}
            </article>
          ))}
        </div>
      </section>

      <section className="features-section section-pad">
        <div className="feature-intro">
          <p className="eyebrow">A recipe with the full picture</p>
          <h2>More than what’s<br />in the ingredients.</h2>
          <p>Good cooking is about knowing what to add—and what to look, listen
            and feel for along the way.</p>
          <ButtonLink className="button-outline" to="/upload">
            Explore your first recipe <ArrowRight aria-hidden="true" size={16} />
          </ButtonLink>
        </div>
        <div className="feature-list">
          {features.map(({ icon: Icon, title, description }) => (
            <article className="feature-item" key={title}>
              <span className="feature-icon"><Icon aria-hidden="true" size={21} /></span>
              <div><h3>{title}</h3><p>{description}</p></div>
            </article>
          ))}
        </div>
      </section>

      <section className="demo-section">
        <div className="demo-copy">
          <p className="eyebrow">A peek at the possibilities</p>
          <h2>Clear enough to follow.<br /><em>Thoughtful enough to feel familiar.</em></h2>
          <p>See how a recipe can pair simple instructions with the visual cues
            and traditional expressions you might hear in a home kitchen.</p>
          <ButtonLink className="button-cream" to={`/recipes/${demoRecipe.id}`}>
            View a sample recipe <ArrowRight aria-hidden="true" size={16} />
          </ButtonLink>
          <p className="demo-disclaimer"><Sparkles aria-hidden="true" size={14} /> Clearly marked demo content—not generated from a video.</p>
        </div>
        <div className="demo-card-wrap">
          <RecipeCard recipe={demoRecipe} />
        </div>
        <MessageCircle aria-hidden="true" className="demo-decoration" size={56} strokeWidth={1} />
      </section>

      <section className="closing-cta">
        <div className="closing-mark"><ChefHat aria-hidden="true" size={22} /></div>
        <p className="eyebrow">Your next favourite might be one video away</p>
        <h2>Let’s make room for<br />more cooks at the table.</h2>
        <ButtonLink to="/upload">
          Get started with a video <ArrowRight aria-hidden="true" size={17} />
        </ButtonLink>
        <p>No cooking experience needed. Just a little curiosity.</p>
      </section>
    </>
  )
}

export default HomePage
