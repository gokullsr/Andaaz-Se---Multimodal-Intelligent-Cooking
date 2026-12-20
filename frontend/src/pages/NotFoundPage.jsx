import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <section className="page-container not-found-page">
      <p className="eyebrow">A little detour</p>
      <h1>We can’t find that page.</h1>
      <p>Let’s head back to the kitchen and start fresh.</p>
      <Link className="button" to="/"><ArrowLeft aria-hidden="true" size={16} /> Back to home</Link>
    </section>
  )
}

export default NotFoundPage
