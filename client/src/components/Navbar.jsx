import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuth";

export default function Navbar() {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        GIU Nexus
      </Link>
      <div className="navbar-links">
        <Link to="/jobs">Jobs</Link>
        {isAuthenticated && user?.role === "jobSeeker" && (
          <Link to="/jobs/saved">Saved</Link>
        )}
        {isAuthenticated ? (
          <>
            <span className="navbar-user">Hi, {user?.name}</span>
            {user?.role === "jobSeeker" && (
              <Link to="/#recommended">Recommended</Link>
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
  );
}
