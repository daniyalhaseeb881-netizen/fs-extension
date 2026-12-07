import { create } from 'zustand'
import loginService from '../services/login'
import blogService from '../services/blogs'
import { getUser, saveUser, removeUser } from '../services/persistentUser'

const initialUser = getUser()
if (initialUser) {
  blogService.setToken(initialUser.token)
}

const useUserStore = create((set) => ({
  user: initialUser,

  initUser: () => {
    const user = getUser()
    if (user) {
      blogService.setToken(user.token)
      set({ user })
    }
  },

  login: async (credentials) => {
    const user = await loginService.login(credentials)
    saveUser(user)
    blogService.setToken(user.token)
    set({ user })
    return user
  },

  logout: () => {
    removeUser()
    blogService.setToken(null)
    set({ user: null })
  },
}))

export default useUserStore
