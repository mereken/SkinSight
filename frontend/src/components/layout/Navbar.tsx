import { Link, NavLink } from 'react-router-dom'
import { Leaf, UserRound, LogOut, Menu, X, Heart } from 'lucide-react'
import { useState } from 'react'
import { useAuth, useFavorites } from '@/hooks/useAuth'
import { clsx } from 'clsx'
import { trackTelemetry } from '@/lib/telemetry'

export function Navbar() {
  const { isAuthenticated, logout } = useAuth()
  const { data: favorites = [] } = useFavorites(isAuthenticated())
  const [open, setOpen] = useState(false)

  const linkCls = ({ isActive }: { isActive: boolean }) =>
    clsx('text-sm font-medium transition-colors',
      isActive ? 'text-primary-700' : 'text-gray-600 hover:text-primary-600')

  return (
    <header className="sticky top-0 z-40 border-b border-primary-100/70 bg-white/95 shadow-sm backdrop-blur">
      <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2 font-bold text-primary-700">
          <Leaf className="w-5 h-5" /> SkinSight
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          <NavLink to="/products" className={linkCls}>Products</NavLink>
          {isAuthenticated() && (
            <>
              <NavLink to="/dashboard" className={linkCls} onClick={() => trackTelemetry('shelf_click')}>
                <span className="inline-flex items-center gap-2">
                  <Heart className="w-3.5 h-3.5" />
                  My Routine Shelf
                  <span className="inline-flex min-w-5 h-5 items-center justify-center rounded-full bg-primary-100 px-1.5 text-[10px] font-semibold text-primary-700">
                    {favorites.length}
                  </span>
                </span>
              </NavLink>
              <NavLink to="/compatibility" className={linkCls}>Compatibility</NavLink>
            </>
          )}
        </nav>

        <div className="hidden md:flex items-center gap-2">
          {isAuthenticated() ? (
            <>
              <NavLink
                to="/profile"
                aria-label="Profile"
                title="Profile"
                className={({ isActive }) =>
                  clsx(
                    'inline-flex h-9 w-9 items-center justify-center rounded-full border transition-colors',
                    isActive
                      ? 'border-primary-200 bg-primary-50 text-primary-700'
                      : 'border-gray-200 bg-gray-50 text-gray-600 hover:border-primary-200 hover:bg-primary-50 hover:text-primary-700'
                  )
                }
              >
                <UserRound className="h-5 w-5" />
              </NavLink>
              <button onClick={() => logout.mutate()}
                className="btn-ghost text-sm flex items-center gap-1.5 text-gray-500">
                <LogOut className="w-4 h-4" /> Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn-outline text-sm px-3 py-1.5">Login</Link>
              <Link to="/register" className="btn-primary text-sm px-3 py-1.5">Sign up</Link>
            </>
          )}
        </div>

        <button className="md:hidden btn-ghost p-1" onClick={() => setOpen(!open)}>
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-gray-100 bg-white px-4 py-3 flex flex-col gap-3">
          <NavLink to="/products" className={linkCls} onClick={() => setOpen(false)}>Products</NavLink>
          {isAuthenticated() && (
            <>
              <NavLink
                to="/dashboard"
                className={linkCls}
                onClick={() => {
                  trackTelemetry('shelf_click')
                  setOpen(false)
                }}
              >
                <span className="inline-flex items-center gap-2">
                  <Heart className="w-3.5 h-3.5" />
                  My Routine Shelf
                  <span className="inline-flex min-w-5 h-5 items-center justify-center rounded-full bg-primary-100 px-1.5 text-[10px] font-semibold text-primary-700">
                    {favorites.length}
                  </span>
                </span>
              </NavLink>
              <NavLink to="/profile" className={linkCls} onClick={() => setOpen(false)}>Profile</NavLink>
              <NavLink to="/compatibility" className={linkCls} onClick={() => setOpen(false)}>Compatibility</NavLink>
              <button
                type="button"
                onClick={() => {
                  setOpen(false)
                  logout.mutate()
                }}
                disabled={logout.isPending}
                className="btn-ghost flex items-center gap-2 self-start text-sm text-gray-600"
              >
                <LogOut className="h-4 w-4" />
                {logout.isPending ? 'Logging out…' : 'Logout'}
              </button>
            </>
          )}
          {!isAuthenticated() && (
            <div className="flex gap-2 pt-1">
              <Link to="/login" className="btn-outline flex-1 text-center py-1.5" onClick={() => setOpen(false)}>Login</Link>
              <Link to="/register" className="btn-primary flex-1 text-center py-1.5" onClick={() => setOpen(false)}>Sign up</Link>
            </div>
          )}
        </div>
      )}
    </header>
  )
}
