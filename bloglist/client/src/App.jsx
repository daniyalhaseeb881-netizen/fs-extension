import { useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import NavBar from './components/NavBar'
import Notification from './components/Notification'
import ErrorBoundary from './components/ErrorBoundary'
import BlogList from './components/BlogList'
import Blog from './components/Blog'
import BlogForm from './components/BlogForm'
import LoginForm from './components/LoginForm'
import Users from './components/Users'
import User from './components/User'
import NotFound from './components/NotFound'
import useBlogStore from './stores/useBlogStore'
import useUserStore from './stores/useUserStore'

const App = () => {
  const initializeBlogs = useBlogStore((state) => state.initializeBlogs)
  const initUser = useUserStore((state) => state.initUser)

  useEffect(() => {
    initUser()
    initializeBlogs()
  }, [initUser, initializeBlogs])

  return (
    <div className="container">
      <NavBar />
      <h1>blog app</h1>
      <ErrorBoundary>
        <Notification />
        <Routes>
          <Route path="/" element={<BlogList />} />
          <Route path="/blogs/:id" element={<Blog />} />
          <Route path="/create" element={<BlogForm />} />
          <Route path="/login" element={<LoginForm />} />
          <Route path="/users" element={<Users />} />
          <Route path="/users/:id" element={<User />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </ErrorBoundary>
    </div>
  )
}

export default App
