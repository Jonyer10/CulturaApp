import { useContext } from 'react'
import { AppContext } from '../context/AppContext'

// Hook personalizado
export const useApp = () => {
  const context = useContext(AppContext)
  if (context === undefined) {
    throw new Error('useApp debe ser usado dentro de AppProvider')
  }
  return context
}