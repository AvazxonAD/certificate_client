import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { CheckCircle, XCircle, X } from 'lucide-react'
import { cn } from '@/utils'

export function Alert({ type = 'success', message, onClose, autoClose = true, duration = 5000 }) {
  const [isVisible, setIsVisible] = useState(false)
  const [isExiting, setIsExiting] = useState(false)


  useEffect(() => {
    // Komponent mount bo'lganda animatsiya bilan ko'rsatish
    setIsVisible(true)

    if (autoClose) {
      // Avtomatik yopish uchun timer
      const timer = setTimeout(() => {
        handleClose()
      }, duration)

      return () => clearTimeout(timer)
    }
  }, [autoClose, duration])

  const handleClose = () => {
    setIsExiting(true)
    // Animatsiya tugaganidan keyin yopish
    setTimeout(() => {
      onClose?.()
    }, 300)
  }

  const alertStyles = {
    success: 'bg-green-50 border-green-200 text-green-800',
    error: 'bg-red-50 border-red-200 text-red-800',
  }

  const iconStyles = {
    success: 'text-green-500',
    error: 'text-red-500',
  }

  const Icon = type === 'success' ? CheckCircle : XCircle

  return (
    <div
      className={cn(
        'relative max-w-sm w-full transition-all duration-300 transform',
        isVisible && !isExiting ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0',
        'border rounded-lg shadow-lg p-4 flex items-start space-x-3',
        alertStyles[type]
      )}
    >
      <Icon className={cn('h-5 w-5 mt-0.5 flex-shrink-0', iconStyles[type])} />
      
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold leading-5 break-words">
          {message || 'Alert xabari'}
        </p>
      </div>

      <button
        onClick={handleClose}
        className="flex-shrink-0 ml-2 hover:opacity-70 transition-opacity"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  )
}

export function AlertContainer({ alerts, removeAlert }) {
  
  return (
    <div className="fixed bottom-4 right-4 z-[9999] space-y-3 pointer-events-none">
      {alerts.map((alert, index) => (
        <div key={alert.id} className="pointer-events-auto">
          <Alert
            type={alert.type}
            message={alert.message}
            onClose={() => removeAlert(alert.id)}
            autoClose={alert.autoClose}
            duration={alert.duration}
          />
        </div>
      ))}
    </div>
  )
}