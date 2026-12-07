import { Link } from 'react-router-dom'
import useBlogStore from '../stores/useBlogStore'

const BlogList = () => {
  const blogs = useBlogStore((state) => state.blogs)
  const sortedBlogs = [...blogs].sort((a, b) => b.likes - a.likes)

  return (
    <div>
      <h2>blogs</h2>
      <div className="blog-list">
        {sortedBlogs.map((blog) => (
          <div key={blog.id} className="blog-item">
            <Link to={`/blogs/${blog.id}`}>
              {blog.title} {blog.author}
            </Link>
          </div>
        ))}
      </div>
    </div>
  )
}

export default BlogList
