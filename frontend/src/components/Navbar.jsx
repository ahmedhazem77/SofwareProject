import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function NavMenu({ label, children }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    if (!open) return undefined

    function handleClickOutside(e) {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false)
      }
    }

    function handleEscape(e) {
      if (e.key === 'Escape') setOpen(false)
    }

    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('keydown', handleEscape)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [open])

  return (
    <div className={`navbar-menu${open ? ' is-open' : ''}`} ref={ref}>
      <button
        type="button"
        className="navbar-menu-trigger"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((v) => !v)}
      >
        {label}
        <span className="navbar-menu-chevron" aria-hidden>
          ▾
        </span>
      </button>
      {open && (
        <div
          className="navbar-menu-panel"
          role="menu"
          onClick={() => setOpen(false)}
        >
          {children}
        </div>
      )}
    </div>
  )
}

function MenuLink({ to, children }) {
  return (
    <Link to={to} className="navbar-menu-link" role="menuitem">
      {children}
    </Link>
  )
}

function MenuButton({ children, onClick }) {
  return (
    <button type="button" className="navbar-menu-link" role="menuitem" onClick={onClick}>
      {children}
    </button>
  )
}

export default function Navbar() {
  const { isAuthenticated, user, logout } = useAuth()
  const navigate = useNavigate()
  function handleLogout() {
    logout()
    navigate('/login')
  }

  const displayName = user?.name?.split(' ')[0] || 'Account'

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        GIU Nexus
      </Link>

      <div className="navbar-end">
        <div className="navbar-primary">
          <Link to="/jobs">Jobs</Link>

          {isAuthenticated && user?.role === 'recruiter' && (
            <Link to="/recruiter/dashboard">Dashboard</Link>
          )}
        </div>

        {isAuthenticated ? (
          <div className="navbar-auth">
            {user?.role === 'admin' && (
              <NavMenu label="Admin">
                <MenuLink to="/admin/dashboard">Dashboard</MenuLink>
                <MenuLink to="/admin/recruiters">Recruiters</MenuLink>
                <MenuLink to="/admin/jobs">Jobs</MenuLink>
                <MenuLink to="/admin/users">Users</MenuLink>
              </NavMenu>
            )}

            <NavMenu label={displayName}>
              {user?.role === 'jobSeeker' && (
                <>
                  <MenuLink to="/profile">Profile</MenuLink>
                  <MenuLink to="/jobs/recommended">Recommended</MenuLink>
                  <MenuLink to="/jobs/saved">Saved jobs</MenuLink>
                  <MenuLink to="/applications/my">My applications</MenuLink>
                  <div className="navbar-menu-divider" role="separator" />
                </>
              )}

              <MenuLink to="/profile/change-password">Change password</MenuLink>
              <div className="navbar-menu-divider" role="separator" />
              <MenuButton onClick={handleLogout}>Logout</MenuButton>
            </NavMenu>
          </div>
        ) : (
          <div className="navbar-primary">
            <Link to="/login">Login</Link>
            <Link to="/register" className="navbar-cta">
              Register
            </Link>
          </div>
        )}
      </div>
    </nav>
  )
}
