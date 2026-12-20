import { Link } from 'react-router-dom'

function ButtonLink({ children, className = '', to, ...props }) {
  return (
    <Link className={`button ${className}`.trim()} to={to} {...props}>
      {children}
    </Link>
  )
}

export default ButtonLink
