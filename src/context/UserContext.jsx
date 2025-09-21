import React, { createContext, useContext, useState, useEffect } from 'react'

const UserContext = createContext()

export const useUser = () => {
  const context = useContext(UserContext)
  if (!context) {
    throw new Error('useUser must be used within a UserProvider')
  }
  return context
}

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  useEffect(() => {
    // Check for stored user data
    const storedUser = localStorage.getItem('essaycrafter_user')
    if (storedUser) {
      const userData = JSON.parse(storedUser)
      setUser(userData)
      setIsLoggedIn(true)
    } else {
      // Demo user for this prototype
      const demoUser = {
        id: 'demo_user',
        email: 'demo@essaycrafter.ai',
        subscriptionTier: 'pro',
        createdAt: new Date().toISOString()
      }
      setUser(demoUser)
      setIsLoggedIn(true)
      localStorage.setItem('essaycrafter_user', JSON.stringify(demoUser))
    }
  }, [])

  const login = (userData) => {
    setUser(userData)
    setIsLoggedIn(true)
    localStorage.setItem('essaycrafter_user', JSON.stringify(userData))
  }

  const logout = () => {
    setUser(null)
    setIsLoggedIn(false)
    localStorage.removeItem('essaycrafter_user')
  }

  return (
    <UserContext.Provider value={{ user, isLoggedIn, login, logout }}>
      {children}
    </UserContext.Provider>
  )
}