import { Outlet, Navigate, useMatch } from 'react-router-dom'
import { Navbar } from './Navbar'
import { useAuthStore } from '@/store/authStore'

export function MainLayout() {
  const isCatalog = useMatch('/products')
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className={`flex-1 mx-auto w-full px-4 py-6 ${isCatalog ? 'max-w-screen-2xl' : 'max-w-6xl'}`}>
        <Outlet />
      </main>
      <footer className="border-t border-primary-100/70 bg-white/50 py-4 text-center text-xs text-gray-500">
        SkinSight © 2026 · Not medical advice. Always consult a dermatologist.
      </footer>
    </div>
  )
}

export function ProtectedRoute() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated())
  return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />
}

export function AuthLayout() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-100 via-canvas to-white flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold text-primary-700">SkinSight</h1>
          <p className="text-sm text-gray-500 mt-1">Know your ingredients</p>
        </div>
        <Outlet />
      </div>
    </div>
  )
}
