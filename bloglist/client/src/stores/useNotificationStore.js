import { create } from 'zustand'

let timeoutId = null

const useNotificationStore = create((set) => ({
  message: null,
  type: 'success',
  notify: (message, type = 'success') => {
    if (timeoutId) {
      clearTimeout(timeoutId)
    }
    set({ message, type })
    timeoutId = setTimeout(() => {
      set({ message: null })
    }, 5000)
  },
}))

export default useNotificationStore
