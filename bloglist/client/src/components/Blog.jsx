import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import useBlogStore from '../stores/useBlogStore'
import useUserStore from '../stores/useUserStore'
import useNotificationStore from '../stores/useNotificationStore'
import NotFound from './NotFound'

const Blog = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const blogs = useBlogStore((state) => state.blogs)
  const loading = useBlogStore((state) => state.loading)
  const likeBlog = useBlogStore((state) => state.likeBlog)
  const deleteBlog = useBlogStore((state) => state.deleteBlog)
  const addComment = useBlogStore((state) => state.addComment)
  const user = useUserStore((state) => state.user)
  const notify = useNotificationStore((state) => state.notify)
  const [comment, setComment] = useState('')

  if (loading) {
    return <div>loading...</div>
  }

  const blog = blogs.find((b) => b.id === id)

  if (!blog) {
    return <NotFound />
  }

  const handleLike = async () => {
    try {
      await likeBlog(blog)
      notify(`you liked '${blog.title}'`)
    } catch {
      notify('failed to like blog', 'error')
    }
  }

  const handleDelete = async () => {
    if (window.confirm(`Remove blog ${blog.title} by ${blog.author}?`)) {
      try {
        await deleteBlog(blog.id)
        notify(`deleted '${blog.title}'`)
        navigate('/')
      } catch {
        notify('failed to delete blog', 'error')
      }
    }
  }

  const handleCommentSubmit = async (e) => {
    e.preventDefault()
    if (!comment.trim()) return
    try {
      await addComment(blog.id, comment)
      setComment('')
      notify('comment added')
    } catch {
      notify('failed to add comment', 'error')
    }
  }

  const canDelete = user && blog.user.username === user.username

  return (
    <div className="card">
      <h2>
        {blog.title} {blog.author}
      </h2>
      <p>
        <a href={blog.url} target="_blank" rel="noreferrer">
          {blog.url}
        </a>
      </p>
      <p>
        {blog.likes} likes <button onClick={handleLike}>like</button>
      </p>
      <p>added by {blog.user.name}</p>
      {canDelete && (
        <button className="danger-btn" onClick={handleDelete}>
          remove
        </button>
      )}

      <h3>comments</h3>
      <form onSubmit={handleCommentSubmit} className="inline-form">
        <input
          type="text"
          aria-label="comment"
          placeholder="Write a comment..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
        />
        <button type="submit">add comment</button>
      </form>
      <ul>
        {(blog.comments || []).map((c, index) => (
          <li key={index}>{c}</li>
        ))}
      </ul>
    </div>
  )
}

export default Blog
