import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Clock, GitCompare, Heart, Home, Leaf, LogOut, Menu, MessageCircle, Search, UserRound, X } from 'lucide-react'
import { clsx } from 'clsx'
import { useAuth, useFavorites } from '@/hooks/useAuth'
import { trackTelemetry } from '@/lib/telemetry'

const sections = [
  { to: '/', label: 'Home', icon: Home },
  { to: '/products', label: 'Products', icon: Search },
  { to: '/dashboard', label: 'My routine', icon: Heart },
  { to: '/compatibility', label: 'Compatibility', icon: GitCompare },
  { to: '/history', label: 'History', icon: Clock },
  { to: '/chat', label: 'Skin chat', icon: MessageCircle },
]

export function Navbar() {
  const { isAuthenticated, logout } = useAuth()
  const signedIn = isAuthenticated()
  const { data: favorites = [] } = useFavorites(signedIn)
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  const { key } = useLocation()

  useEffect(() => setOpen(false), [key])

  return (
    <header className="sticky top-0 z-40 border-b border-primary-100 bg-white/95 backdrop-blur">
      <div className="relative mx-auto flex h-16 max-w-screen-2xl items-center justify-between gap-3 px-4 sm:px-6"
        onKeyDown={(event) => {
          if (open && event.key === 'Escape') {
            setOpen(false)
            toggle.current?.focus()
          }
        }}>
        <Link to="/" onClick={() => setOpen(false)} className="inline-flex items-center gap-2 text-lg font-bold text-primary-700">
          <Leaf size={21} /> SkinSight
        </Link>
        <button ref={toggle} type="button" aria-controls="site-navigation" aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-primary-50 text-primary-800 lg:hidden">
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>

        <nav id="site-navigation" aria-label="Main navigation"
          className={clsx(open ? 'flex' : 'hidden',
            'absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] flex-col gap-1 overflow-y-auto border-b bg-white p-3 shadow-md lg:static lg:flex lg:flex-1 lg:flex-row lg:items-center lg:overflow-visible lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none')}>
          {sections.filter(({ to }) => signedIn || to === '/' || to === '/products').map(({ to, label, icon: Icon }) => (
            <NavLink key={to} to={to} end={to === '/'} onClick={() => {
              setOpen(false)
              if (to === '/dashboard') trackTelemetry('shelf_click')
            }} className={({ isActive }) => clsx('inline-flex items-center gap-2 rounded-xl px-3 py-3 text-sm font-medium lg:py-2',
              isActive ? 'bg-primary-50 text-primary-800' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900')}>
              <Icon size={16} /> {label}
              {to === '/dashboard' && <span className="rounded-full bg-primary-100 px-2 text-xs text-primary-800">{favorites.length}</span>}
            </NavLink>
          ))}
          <div className="mt-2 flex items-center gap-2 border-t pt-3 lg:ml-auto lg:mt-0 lg:border-0 lg:pt-0">
            {signedIn ? (
              <>
                <NavLink to="/profile" onClick={() => setOpen(false)} className={({ isActive }) => clsx('inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium',
                  isActive ? 'bg-primary-50 text-primary-800' : 'text-gray-700 hover:bg-gray-50')}>
                  <UserRound size={16} /> Profile
                </NavLink>
                <button type="button" disabled={logout.isPending} onClick={() => { setOpen(false); logout.mutate() }}
                  className="inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm text-gray-600 hover:bg-gray-50">
                  <LogOut size={16} /> Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn-outline px-4 py-2 text-sm">Login</Link>
                <Link to="/register" className="btn-primary px-4 py-2 text-sm">Sign up</Link>
              </>
            )}
          </div>
        </nav>
      </div>
    </header>
  )
}
