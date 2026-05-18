import SkillChip from "../components/SkillChip";
import "../styles/profile.css";

const Profile = () => {
  const profile = {
    name: "User Name",
    title: "Software Developer",
    bio: "I am a frontend developer with experience in React, JavaScript, Node.js and MongoDB.",
    skills: ["React", "JavaScript", "Node.js", "MongoDB"],
  };

  return (
    <div className="profile-page">
      <div className="profile-shell">
        <div className="profile-header">
          <div>
            <p className="page-eyebrow">My Profile</p>
            <h1>{profile.name}</h1>
            <p className="page-subtitle">{profile.title}</p>
          </div>

          <a href="/profile/edit" className="edit-profile-btn">
            Edit Profile
          </a>
        </div>

        <div className="profile-grid">
          <section className="profile-card main-card">
            <div className="section-title">
              <h2>Bio</h2>
            </div>

            <p className="profile-bio">
              {profile.bio || "No bio added yet."}
            </p>
          </section>

          <aside className="profile-card skills-card">
            <div className="section-title">
              <h2>Skills</h2>
            </div>

            {profile.skills && profile.skills.length > 0 ? (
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
  );
};

export default Profile;