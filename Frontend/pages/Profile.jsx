import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import SkillChip from '../components/SkillChip'
import Spinner from '../components/Spinner'
import {
  extractSkillsFromProfile,
  getProfile,
} from '../services/profileServices'
import '../styles/profile.css'

export default function Profile() {
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)
  const [extracting, setExtracting] = useState(false)
  const [error, setError] = useState('')
  const [extractError, setExtractError] = useState('')

  useEffect(() => {
    let cancelled = false

    async function load() {
      setLoading(true)
      setError('')

      try {
        const user = await getProfile()
        if (!cancelled) {
          setProfile(user)
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message)
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    load()

    return () => {
      cancelled = true
    }
  }, [])

  async function handleExtractSkills() {
    setExtractError('')

    if (!profile?.bio?.trim()) {
      setExtractError('Bio is empty. Update your profile first.')
      return
    }

    try {
      setExtracting(true)
      const skills = await extractSkillsFromProfile(profile.bio)
      setProfile((prev) => ({ ...prev, skills }))
    } catch (err) {
      setExtractError(err.message)
    } finally {
      setExtracting(false)
    }
  }

  if (loading) {
    return (
      <div className="profile-page">
        <Spinner />
      </div>
    )
  }

  if (error) {
    return (
      <div className="profile-page">
        <p className="form-error">{error}</p>
      </div>
    )
  }

  return (
    <div className="profile-page">
      <div className="profile-shell">
        <div className="profile-header">
          <div>
            <p className="page-eyebrow">My Profile</p>
            <h1>{profile.name}</h1>
            <p className="page-subtitle">{profile.email}</p>
          </div>

          <Link to="/profile/edit" className="edit-profile-btn">
            Edit Profile
          </Link>
        </div>

        <div className="profile-grid">
          <section className="profile-card main-card">
            <div className="section-title">
              <h2>Bio</h2>
            </div>

            <p className="profile-bio">
              {profile.bio || 'No bio added yet.'}
            </p>

            <div className="profile-extract-row">
              <button
                type="button"
                className="extract-skills-btn"
                onClick={handleExtractSkills}
                disabled={extracting}
              >
                {extracting ? 'Extracting...' : 'Extract Skills from Bio'}
              </button>
              {extractError && (
                <p className="profile-inline-error">
                  {extractError}
                  {extractError.toLowerCase().includes('bio') && (
                    <>
                      {' '}
                      <Link to="/profile/edit">Edit profile</Link>
                    </>
                  )}
                </p>
              )}
            </div>
          </section>

          <aside className="profile-card skills-card">
            <div className="section-title">
              <h2>Skills</h2>
            </div>

            {profile.skills?.length > 0 ? (
              <div className="skills-list">
                {profile.skills.map((skill) => (
                  <SkillChip key={skill} skill={skill} />
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <div className="empty-icon">🧩</div>
                <h3>No skills added</h3>
                <p>Edit your profile to extract skills from your bio.</p>
              </div>
            )}
          </aside>
        </div>
      </div>
    </div>
  )
}
