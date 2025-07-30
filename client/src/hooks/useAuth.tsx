import { useState, useEffect } from 'react'

interface User {
  id: string
  email: string
  plan: string
  role?: string
}

export function useAuth() {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Mock user for demo
    setTimeout(() => {
      setUser({
        id: '1',
        email: 'demo@arbiboard.com',
        plan: 'premium',
        role: 'user'
      })
      setLoading(false)
    }, 100)
  }, [])

  const login = (email: string, password: string) => {
    console.log('Login attempt:', email)
  }

  const logout = () => {
    setUser(null)
  }

  return {
    user,
    loading,
    login,
    logout
  }
}