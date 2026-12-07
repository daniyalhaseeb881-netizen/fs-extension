import { create } from 'zustand'
import blogService from '../services/blogs'

const useBlogStore = create((set) => ({
  blogs: [],
  loading: true,

  initializeBlogs: async () => {
    const blogs = await blogService.getAll()
    set({ blogs, loading: false })
  },

  createBlog: async (newBlog) => {
    const createdBlog = await blogService.create(newBlog)
    set((state) => ({ blogs: state.blogs.concat(createdBlog) }))
    return createdBlog
  },

  likeBlog: async (blog) => {
    const payload = {
      title: blog.title,
      author: blog.author,
      url: blog.url,
      likes: blog.likes + 1,
    }
    const updatedBlog = await blogService.update(blog.id, payload)
    set((state) => ({
      blogs: state.blogs.map((b) =>
        b.id === updatedBlog.id ? updatedBlog : b
      ),
    }))
    return updatedBlog
  },

  deleteBlog: async (id) => {
    await blogService.remove(id)
    set((state) => ({
      blogs: state.blogs.filter((b) => b.id !== id),
    }))
  },

  addComment: async (id, comment) => {
    const updatedBlog = await blogService.addComment(id, comment)
    set((state) => ({
      blogs: state.blogs.map((b) =>
        b.id === updatedBlog.id ? updatedBlog : b
      ),
    }))
    return updatedBlog
  },
}))

export default useBlogStore
