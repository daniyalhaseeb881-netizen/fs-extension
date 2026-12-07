import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import useBlogStore from '../stores/useBlogStore'
import useNotificationStore from '../stores/useNotificationStore'

const BlogForm = () => {
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [url, setUrl] = useState('')
  const createBlog = useBlogStore((state) => state.createBlog)
  const notify = useNotificationStore((state) => state.notify)
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const created = await createBlog({ title, author, url })
      notify(`a new blog '${created.title}' by ${created.author} added`)
      navigate('/')
    } catch {
      notify('failed to create blog', 'error')
    }
  }

  return (
    <div className="card">
      <h2>create new</h2>
      <form onSubmit={handleSubmit} className="stack-form">
        <div>
          <label>title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>
        <div>
          <label>author</label>
          <input
            type="text"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
          />
        </div>
        <div>
          <label>url</label>
          <input
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
          />
        </div>
        <button type="submit">create</button>
      </form>
    </div>
  )
}

export default BlogForm
