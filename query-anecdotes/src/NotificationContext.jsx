import { createContext, useContext, useEffect, useRef, useState } from 'react'

const NotificationContext = createContext(null)

export const NotificationContextProvider = ({ children }) => {
  const [notification, setNotification] = useState('')
  const timer = useRef(null)

  useEffect(() => () => clearTimeout(timer.current), [])

  const setNotificationWithTimeout = (message) => {
    clearTimeout(timer.current)
    setNotification(message)
    timer.current = setTimeout(() => setNotification(''), 5000)
  }

  return (
    <NotificationContext.Provider
      value={{ notification, setNotification: setNotificationWithTimeout }}
    >
      {children}
    </NotificationContext.Provider>
  )
}

export const useNotification = () => {
  const context = useContext(NotificationContext)

  if (!context) {
    throw new Error('useNotification must be used within NotificationContextProvider')
  }

  return context
}
