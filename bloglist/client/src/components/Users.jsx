import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import userService from '../services/users'
import useBlogStore from '../stores/useBlogStore'

const Users = () => {
  const [users, setUsers] = useState([])
  const blogs = useBlogStore((state) => state.blogs)

  useEffect(() => {
    userService.getAll().then((data) => setUsers(data))
  }, [blogs])

  return (
    <div className="card">
      <h2>Users</h2>
      <table className="users-table">
        <thead>
          <tr>
            <th></th>
            <th>blogs created</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>
                <Link to={`/users/${user.id}`}>{user.name}</Link>
              </td>
              <td>{user.blogs.length}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default Users
