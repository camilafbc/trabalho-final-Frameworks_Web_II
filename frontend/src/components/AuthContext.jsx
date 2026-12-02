import { useEffect, useState } from 'react'
import { getCurrentUser, login as loginRequest, register as registerRequest } from '../service'
import { AuthContext } from './authState'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(() => Boolean(localStorage.getItem('ordens-token')))

  useEffect(() => {
    let active = true
    const token = localStorage.getItem('ordens-token')

    if (!token) {
      return
    }

    getCurrentUser()
      .then((currentUser) => {
        if (active) setUser(currentUser)
      })
      .catch(() => {
        localStorage.removeItem('ordens-token')
        if (active) setUser(null)
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [])

  const saveSession = async (token) => {
    localStorage.setItem('ordens-token', token)
    try {
      const currentUser = await getCurrentUser()
      setUser(currentUser)
      return currentUser
    } catch (error) {
      localStorage.removeItem('ordens-token')
      setUser(null)
      throw error
    }
  }

  const signIn = async (credentials) => saveSession(await loginRequest(credentials))
  const signUp = async (details) => saveSession(await registerRequest(details))
  const signOut = () => {
    localStorage.removeItem('ordens-token')
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, loading, signIn, signUp, signOut }}>
      {children}
    </AuthContext.Provider>
  )
}
