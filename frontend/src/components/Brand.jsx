import { ChefHat } from 'lucide-react'
import { Link } from 'react-router-dom'

function Brand() {
  return (
    <Link aria-label="ANDAAZ SE home" className="brand" to="/">
      <span className="brand-mark">
        <ChefHat aria-hidden="true" size={22} strokeWidth={1.8} />
      </span>
      <span className="brand-name">
        ANDAAZ <span>SE</span>
      </span>
    </Link>
  )
}

export default Brand
