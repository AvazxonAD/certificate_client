import { createContext, useContext, useState, useCallback } from 'react'
import { AlertContainer } from '@/components/ui'

const AlertContext = createContext(null)

export const useAlert = () => {
  const context = useContext(AlertContext)
  if (!context) {
    throw new Error('useAlert AlertProvider ichida ishlatilishi kerak')
  }
  return context
}

export const AlertProvider = ({ children }) => {
  const [alerts, setAlerts] = useState([])

  // Alert qo'shish
  const addAlert = useCallback((type, message, options = {}) => {
    const id = Date.now() + Math.random()
    const newAlert = {
      id,
      type,
      message,
      autoClose: options.autoClose !== false, // Default true
      duration: options.duration || 5000, // Default 5 soniya
    }

    setAlerts(prev => [...prev, newAlert])
    return id
  }, [])

  // Success alert
  const showSuccess = useCallback((message, options = {}) => {
    return addAlert('success', message, options)
  }, [addAlert])

  // Error alert  
  const showError = useCallback((message, options = {}) => {
    return addAlert('error', message, options)
  }, [addAlert])

  // Alert o'chirish
  const removeAlert = useCallback((id) => {
    setAlerts(prev => prev.filter(alert => alert.id !== id))
  }, [])

  // Barcha alertlarni tozalash
  const clearAlerts = useCallback(() => {
    setAlerts([])
  }, [])

  const value = {
    alerts,
    addAlert,
    showSuccess,
    showError,
    removeAlert,
    clearAlerts,
  }

  return (
    <AlertContext.Provider value={value}>
      {children}
      <AlertContainer alerts={alerts} removeAlert={removeAlert} />
    </AlertContext.Provider>
  )
}