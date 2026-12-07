import { Link } from 'react-router-dom'

const NotFound = () => {
  return (
    <div className="card">
      <h2>Page not found</h2>
      <p>The page you are looking for does not exist.</p>
      <Link to="/">Go back to blogs</Link>
    </div>
  )
}

export default NotFound
