import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from '@/contexts/AuthContext'
import { AlertProvider } from '@/contexts/AlertContext'
import { ProtectedRoute } from '@/components/ProtectedRoute'
import { MainPage, LoginPage, StaffSearchPage } from '@/pages'
import { ROUTES } from '@/constants'
import '@/styles/globals.css'

function AppRoutes() {
  const { isAuthenticated } = useAuth()

  return (
    <Routes>
      <Route 
        path={ROUTES.LOGIN} 
        element={isAuthenticated ? <Navigate to={ROUTES.MAIN} replace /> : <LoginPage />} 
      />
      <Route 
        path={ROUTES.MAIN} 
        element={
          <ProtectedRoute>
            <MainPage />
          </ProtectedRoute>
        } 
      />
      <Route 
        path={ROUTES.STAFF_SEARCH} 
        element={
          <ProtectedRoute>
            <StaffSearchPage />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="*" 
        element={<Navigate to={isAuthenticated ? ROUTES.MAIN : ROUTES.LOGIN} replace />} 
      />
    </Routes>
  )
}

function App() {
  return (
    <AuthProvider>
      <AlertProvider>
        <Router>
          <AppRoutes />
        </Router>
      </AlertProvider>
    </AuthProvider>
  )
}

export default App