import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import useUserStore from '../stores/useUserStore'
import useNotificationStore from '../stores/useNotificationStore'

const LoginForm = () => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const login = useUserStore((state) => state.login)
  const notify = useNotificationStore((state) => state.notify)
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const user = await login({ username, password })
      notify(`welcome back ${user.name}`)
      navigate('/')
    } catch {
      notify('wrong username or password', 'error')
    }
  }

  return (
    <div className="card">
      <h2>Log in to application</h2>
      <form onSubmit={handleSubmit} className="stack-form">
        <div>
          <label>username</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>
        <div>
          <label>password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <button type="submit">login</button>
      </form>
    </div>
  )
}

export default LoginForm
