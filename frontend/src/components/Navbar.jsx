import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Navbar() {
  const { isAuthenticated, user, logout } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/login')
  }

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        GIU Nexus
      </Link>
      <div className="navbar-links">
        {isAuthenticated ? (
          <>
            <span className="navbar-user">Hi, {user?.name}</span>

            {user?.role === 'jobSeeker' && (
              <Link to="/jobs/recommended">Recommended</Link>
            )}

            {user?.role === 'recruiter' && (
              <Link to="/recruiter/dashboard">Dashboard</Link>
            )}

            {user?.role === 'admin' && (
              <>
                <Link to="/admin/dashboard">Admin</Link>
                <Link to="/admin/recruiters">Recruiters</Link>
                <Link to="/admin/jobs">Jobs</Link>
                <Link to="/admin/users">Users</Link>
              </>
            )}

            <Link to="/profile/change-password">Password</Link>

            {user?.role === 'jobSeeker' && (
              <Link to="/jobs/recommended">Recommended</Link>
            )}
            <button type="button" className="btn-link" onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  )
}
