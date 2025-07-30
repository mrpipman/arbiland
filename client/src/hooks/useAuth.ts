import { useState, useEffect } from 'react'

interface User {
  id: string
  email: string
  plan: 'trial' | 'basics' | 'standard' | 'premium' | 'admin'
  role: 'user' | 'admin'
}

export function useAuth() {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check localStorage for current user (demo mode)
    const storedUser = localStorage.getItem('currentUser')
    if (storedUser) {
      try {
        const userData = JSON.parse(storedUser)
        setUser(userData)
      } catch (error) {
        console.error('Error parsing stored user:', error)
        localStorage.removeItem('currentUser')
      }
    }
    setIsLoading(false)
  }, [])

  const login = (userData: User) => {
    setUser(userData)
    localStorage.setItem('currentUser', JSON.stringify(userData))
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('currentUser')
  }

  const isAdmin = user?.role === 'admin'
  const plan = user?.plan || 'trial'

  return {
    user,
    isLoading,
    login,
    logout,
    isAdmin,
    plan,
    isAuthenticated: !!user
  }
}