import { Link, useNavigate } from 'react-router-dom'
import useUserStore from '../stores/useUserStore'
import useNotificationStore from '../stores/useNotificationStore'

const NavBar = () => {
  const user = useUserStore((state) => state.user)
  const logout = useUserStore((state) => state.logout)
  const notify = useNotificationStore((state) => state.notify)
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    notify('logged out')
    navigate('/')
  }

  return (
    <nav className="navbar">
      <div className="nav-links">
        <Link to="/">blogs</Link>
        <Link to="/users">users</Link>
        {user ? (
          <Link to="/create">new blog</Link>
        ) : (
          <Link to="/login">login</Link>
        )}
      </div>
      {user && (
        <div className="nav-user">
          <span>{user.name} logged in</span>
          <button onClick={handleLogout}>logout</button>
        </div>
      )}
    </nav>
  )
}

export default NavBar
