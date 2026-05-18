import { useState } from "react";
import SkillChip from "../components/SkillChip";
import { extractSkillsFromProfile } from "../services/profileService";
import "../styles/profile.css";

const ProfileEdit = () => {
  const [bio, setBio] = useState("");
  const [skills, setSkills] = useState([]);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [loadingSkills, setLoadingSkills] = useState(false);

  const handleExtractSkills = async () => {
    setError("");
    setSuccessMessage("");

    if (!bio.trim()) {
      setError("Please write your bio before extracting skills.");
      return;
    }

    try {
      setLoadingSkills(true);

      const extractedSkills = await extractSkillsFromProfile(bio);

      setSkills(extractedSkills);

      if (extractedSkills.length === 0) {
        setSuccessMessage("No skills were detected. Try adding more technical details.");
      } else {
        setSuccessMessage("Skills extracted successfully.");
      }
    } catch (err) {
      setError(err.message || "Failed to extract skills.");
    } finally {
      setLoadingSkills(false);
    }
  };

  const handleRemoveSkill = (skillToRemove) => {
    setSkills((previousSkills) =>
      previousSkills.filter((skill) => skill !== skillToRemove)
    );
  };

  return (
    <div className="profile-page">
      <div className="profile-shell">
        <div className="profile-header">
          <div>
            <p className="page-eyebrow">Profile Management</p>
            <h1>Edit Profile</h1>
            <p className="page-subtitle">
              Update your bio and use AI to extract skills automatically.
            </p>
          </div>

          <button type="button" className="secondary-btn">
            Cancel
          </button>
        </div>

        <div className="profile-grid">
          <section className="profile-card main-card">
            <div className="section-title">
              <h2>Basic Information</h2>
              <p>Write a short bio describing your experience and technologies.</p>
            </div>

            <div className="form-group">
              <label htmlFor="bio">Bio</label>

              <textarea
                id="bio"
                className={`profile-textarea ${error ? "input-error" : ""}`}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder="Example: I am a frontend developer with experience in React, JavaScript, Node.js, MongoDB and Machine Learning."
                rows={7}
              />

              <div className="bio-footer">
                <span>{bio.length} characters</span>
                <span>AI reads this text to detect skills.</span>
              </div>

              {error && <p className="error-text">{error}</p>}
              {successMessage && <p className="success-text">{successMessage}</p>}
            </div>

            <div className="actions-row">
              <button
                type="button"
                className="extract-skills-btn"
                onClick={handleExtractSkills}
                disabled={loadingSkills}
              >
                {loadingSkills ? "Extracting Skills..." : "Extract Skills"}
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
      </div>
    </div>
  );
};

export default ProfileEdit;