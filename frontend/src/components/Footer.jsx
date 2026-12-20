import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Brand from './Brand'

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div>
          <Brand />
          <p>Every family recipe deserves to be understood.</p>
        </div>
        <div className="footer-links">
          <Link to="/#how-it-works">How it works</Link>
          <Link to="/history">Recipe history</Link>
          <Link className="footer-upload" to="/upload">
            Get started <ArrowUpRight aria-hidden="true" size={14} />
          </Link>
        </div>
        <p className="footer-note">Made with care for the cooks learning by watching.</p>
      </div>
    </footer>
  )
}

export default Footer
