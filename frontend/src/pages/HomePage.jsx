import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function HomePage() {

  const {
    isAuthenticated,
    user
  } = useAuth()

  return (

    <div className="home-page">

      {/* HERO */}

      <section className="hero-section">

        <div className="hero-content">

          <span className="hero-badge">
            AI-Powered Career Platform
          </span>

          <h1>
            Find Your Dream Job
            <br />
            Smarter & Faster
          </h1>

          <p className="hero-subtitle">

            GIU Nexus helps students, recruiters,
            and companies connect through AI-powered
            recommendations and modern hiring tools.

          </p>

          {!isAuthenticated ? (

            <div className="hero-actions">

              <Link
                to="/register"
                className="hero-btn primary"
              >
                Get Started
              </Link>

              <Link
                to="/login"
                className="hero-btn secondary"
              >
                Login
              </Link>

            </div>

          ) : (

            <div className="hero-actions">

              <span className="welcome-text">

                Welcome back,
                <strong> {user?.name}</strong>

              </span>

              {user?.role === 'jobSeeker' && (

                <Link
                  to="/jobs/recommended"
                  className="hero-btn primary"
                >
                  Recommended Jobs
                </Link>

              )}

            </div>

          )}

        </div>

      </section>

      {/* STATS */}

      <section className="stats-section">

        <div className="stat-card">

          <h2>10K+</h2>

          <p>Jobs Posted</p>

        </div>

        <div className="stat-card">

          <h2>500+</h2>

          <p>Recruiters</p>

        </div>

        <div className="stat-card">

          <h2>AI</h2>

          <p>Smart Recommendations</p>

        </div>

      </section>

      {/* FEATURES */}

      <section className="features-section">

        <div className="feature-card">

          <div className="feature-icon">
            🤖
          </div>

          <h3>
            AI Recommendations
          </h3>

          <p>
            Personalized job suggestions
            based on your skills.
          </p>

        </div>

        <div className="feature-card">

          <div className="feature-icon">
            ⚡
          </div>

          <h3>
            Fast Applications
          </h3>

          <p>
            Apply quickly and manage
            your applications easily.
          </p>

        </div>

        <div className="feature-card">

          <div className="feature-icon">
            🧠
          </div>

          <h3>
            Skill Extraction
          </h3>

          <p>
            Automatically extract
            skills from profiles and resumes.
          </p>

        </div>

      </section>

    </div>

  )

}