import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import SkillChip from '../components/SkillChip'
import Spinner from '../components/Spinner'
import {
  extractSkillsFromProfile,
  getProfile,
  updateProfile,
} from '../services/profileServices'
import '../styles/profile.css'

export default function ProfileEdit() {
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [bio, setBio] = useState('')
  const [skills, setSkills] = useState([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [successMessage, setSuccessMessage] = useState('')
  const [loadingSkills, setLoadingSkills] = useState(false)

  useEffect(() => {
    let cancelled = false

    async function load() {
      try {
        const user = await getProfile()
        if (!cancelled) {
          setName(user.name || '')
          setBio(user.bio || '')
          setSkills(user.skills || [])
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

  async function handleSave(e) {
    e.preventDefault()
    setError('')
    setSuccessMessage('')
    setSaving(true)

    try {
      const user = await updateProfile({ name, bio })
      setSkills(user.skills || skills)
      setSuccessMessage('Profile saved.')
      setTimeout(() => navigate('/profile'), 800)
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  async function handleExtractSkills() {
    setError('')
    setSuccessMessage('')

    if (!bio.trim()) {
      setError('Please write your bio before extracting skills.')
      return
    }

    try {
      setLoadingSkills(true)
      await updateProfile({ name, bio })
      const extractedSkills = await extractSkillsFromProfile(bio)
      setSkills(extractedSkills)

      if (extractedSkills.length === 0) {
        setSuccessMessage(
          'No skills were detected. Try adding more technical details.',
        )
      } else {
        setSuccessMessage('Skills extracted successfully.')
      }
    } catch (err) {
      setError(err.message || 'Failed to extract skills.')
    } finally {
      setLoadingSkills(false)
    }
  }

  function handleRemoveSkill(skillToRemove) {
    setSkills((previousSkills) =>
      previousSkills.filter((skill) => skill !== skillToRemove),
    )
  }

  if (loading) {
    return (
      <div className="profile-page">
        <Spinner />
      </div>
    )
  }

  return (
    <div className="profile-page">
      <form className="profile-shell" onSubmit={handleSave}>
        <div className="profile-header">
          <div>
            <p className="page-eyebrow">Profile Management</p>
            <h1>Edit Profile</h1>
            <p className="page-subtitle">
              Update your bio and use AI to extract skills automatically.
            </p>
          </div>

          <button
            type="button"
            className="secondary-btn"
            onClick={() => navigate('/profile')}
          >
            Cancel
          </button>
        </div>

        <div className="profile-grid">
          <section className="profile-card main-card">
            <div className="section-title">
              <h2>Basic Information</h2>
              <p>Name and bio are saved to your account.</p>
            </div>

            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input
                id="name"
                type="text"
                className="profile-input"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="bio">Bio</label>
              <textarea
                id="bio"
                className={`profile-textarea ${error ? 'input-error' : ''}`}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder="Example: Frontend developer with React, JavaScript, Node.js..."
                rows={7}
              />
              <div className="bio-footer">
                <span>{bio.length} characters</span>
                <span>AI reads this text to detect skills.</span>
              </div>
              {error && <p className="error-text">{error}</p>}
              {successMessage && (
                <p className="success-text">{successMessage}</p>
              )}
            </div>

            <div className="actions-row">
              <button
                type="button"
                className="extract-skills-btn"
                onClick={handleExtractSkills}
                disabled={loadingSkills}
              >
                {loadingSkills ? 'Extracting Skills...' : 'Extract Skills'}
              </button>
              <button
                type="submit"
                className="primary-btn"
                disabled={saving}
              >
                {saving ? 'Saving...' : 'Save profile'}
              </button>
            </div>
          </section>

          <aside className="profile-card skills-card">
            <div className="section-title">
              <h2>Extracted Skills</h2>
              <p>Skills refresh immediately without reloading the page.</p>
            </div>

            <div className="skills-box">
              {skills.length > 0 ? (
                <div className="skills-list">
                  {skills.map((skill) => (
                    <SkillChip
                      key={skill}
                      skill={skill}
                      onRemove={handleRemoveSkill}
                    />
                  ))}
                </div>
              ) : (
                <div className="empty-state">
                  <div className="empty-icon">✨</div>
                  <h3>No skills yet</h3>
                  <p>Write your bio, then click Extract Skills.</p>
                </div>
              )}
            </div>
          </aside>
        </div>
      </form>
    </div>
  )
}
