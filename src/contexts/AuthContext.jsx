import { createContext, useContext, useState, useEffect } from 'react'
import { STORAGE_KEYS } from '@/constants'

const AuthContext = createContext(null)

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth AuthProvider ichida ishlatilishi kerak')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Sahifa yuklanganda authentication holatin tekshirish
    const token = localStorage.getItem(STORAGE_KEYS.AUTH_TOKEN)
    if (token) {
      setIsAuthenticated(true)
    }
    setIsLoading(false)
  }, [])

  const login = async (username, password) => {
    // Hozircha qattiq kodlangan ma'lumotlar
    if (username === 'admin' && password === '123') {
      const token = 'fake-jwt-token'
      localStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, token)
      setIsAuthenticated(true)
      return { success: true }
    } else {
      return { success: false, error: 'Noto\'g\'ri foydalanuvchi nomi yoki parol' }
    }
  }

  const logout = () => {
    localStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN)
    setIsAuthenticated(false)
  }

  const value = {
    isAuthenticated,
    isLoading,
    login,
    logout,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}