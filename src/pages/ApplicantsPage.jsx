import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";
import ApplicationStatusBadge from "../components/ApplicationStatusBadge";

const ApplicantsPage = () => {
  const { jobId } = useParams();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchApplicants = async () => {
      try {
        const res = await api.get(`/jobs/${jobId}/applicants`);
        setApplications(res.data.applications);
      } catch (err) {
        setError("Failed to load applicants. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchApplicants();
  }, [jobId]);

  const handleStatusChange = async (applicationId, newStatus) => {
    try {
      const res = await api.patch(`/applications/${applicationId}/status`, {
        status: newStatus,
      });
      setApplications((prev) =>
        prev.map((app) =>
          app._id === applicationId
            ? { ...app, status: res.data.application.status }
            : app
        )
      );
    } catch (err) {
      alert("Failed to update status. Please try again.");
    }
  };

  if (loading) {
    return (
      <div style={{ textAlign: "center", marginTop: "50px", fontSize: "18px" }}>
        Loading applicants...
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ textAlign: "center", marginTop: "50px", color: "red" }}>
        {error}
      </div>
    );
  }

  if (applications.length === 0) {
    return (
      <div style={{ textAlign: "center", marginTop: "50px", fontSize: "18px" }}>
        No applicants yet for this job.
      </div>
    );
  }

  return (
    <div style={{ maxWidth: "900px", margin: "40px auto", padding: "0 20px" }}>
      <h1 style={{ marginBottom: "24px" }}>Applicants</h1>

      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          backgroundColor: "#fff",
          borderRadius: "12px",
          overflow: "hidden",
          boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
        }}
      >
        <thead>
          <tr style={{ backgroundColor: "#F3F4F6" }}>
            <th style={thStyle}>Name</th>
            <th style={thStyle}>Email</th>
            <th style={thStyle}>Skills</th>
            <th style={thStyle}>Cover Letter</th>
            <th style={thStyle}>Applied On</th>
            <th style={thStyle}>Status</th>
            <th style={thStyle}>Action</th>
          </tr>
        </thead>
        <tbody>
          {applications.map((app) => (
            <tr key={app._id} style={{ borderBottom: "1px solid #E5E7EB" }}>
              <td style={tdStyle}>{app.user?.name}</td>
              <td style={tdStyle}>{app.user?.email}</td>
              <td style={tdStyle}>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "4px" }}>
                  {app.user?.skills?.length > 0 ? (
                    app.user.skills.map((skill, index) => (
                      <span
                        key={index}
                        style={{
                          backgroundColor: "#EFF6FF",
                          color: "#1D4ED8",
                          padding: "2px 8px",
                          borderRadius: "999px",
                          fontSize: "12px",
                        }}
                      >
                        {skill}
                      </span>
                    ))
                  ) : (
                    <span style={{ color: "#9CA3AF", fontSize: "13px" }}>
                      No skills
                    </span>
                  )}
                </div>
              </td>
              <td style={tdStyle}>
                {app.coverLetter ? (
                  <span style={{ fontSize: "13px" }}>
                    {app.coverLetter.length > 50
                      ? app.coverLetter.substring(0, 50) + "..."
                      : app.coverLetter}
                  </span>
                ) : (
                  <span style={{ color: "#9CA3AF", fontSize: "13px" }}>
                    No cover letter
                  </span>
                )}
              </td>
              <td style={tdStyle}>
                {new Date(app.appliedAt).toLocaleDateString()}
              </td>
              <td style={tdStyle}>
                <ApplicationStatusBadge status={app.status} />
              </td>
              <td style={tdStyle}>
                <select
                  value={app.status}
                  onChange={(e) => handleStatusChange(app._id, e.target.value)}
                  style={{
                    padding: "6px 10px",
                    borderRadius: "8px",
                    border: "1px solid #D1D5DB",
                    fontSize: "13px",
                    cursor: "pointer",
                  }}
                >
                  <option value="pending">Pending</option>
                  <option value="shortlisted">Shortlisted</option>
                  <option value="rejected">Rejected</option>
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const thStyle = {
  padding: "14px 16px",
  textAlign: "left",
  fontSize: "13px",
  fontWeight: "600",
  color: "#374151",
};

const tdStyle = {
  padding: "14px 16px",
  fontSize: "14px",
  color: "#374151",
  verticalAlign: "top",
};

export default ApplicantsPage;