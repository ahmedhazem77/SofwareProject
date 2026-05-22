import { useState, useEffect } from "react";
import api from "../services/api";
import ApplicationStatusBadge from "../components/ApplicationStatusBadge";

const MyApplicationsPage = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const res = await api.get("/applications/my");
        setApplications(res.data.applications);
      } catch (err) {
        setError("Failed to load your applications. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchApplications();
  }, []);

  if (loading) {
    return (
      <div style={{ textAlign: "center", marginTop: "50px", fontSize: "18px" }}>
        Loading your applications...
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
        You haven't applied to any jobs yet.
      </div>
    );
  }

  return (
    <div style={{ maxWidth: "800px", margin: "40px auto", padding: "0 20px" }}>
      <h1 style={{ marginBottom: "24px" }}>My Applications</h1>

      {applications.map((app) => (
        <div
          key={app._id}
          style={{
            border: "1px solid #E5E7EB",
            borderRadius: "12px",
            padding: "20px",
            marginBottom: "16px",
            backgroundColor: "#fff",
            boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div>
              <h2 style={{ margin: "0 0 4px 0", fontSize: "18px" }}>
                {app.job?.title}
              </h2>
              <p style={{ margin: "0 0 4px 0", color: "#6B7280" }}>
                {app.job?.company}
              </p>
              <p style={{ margin: "0 0 4px 0", color: "#6B7280", fontSize: "13px" }}>
                {app.job?.type} • {app.job?.location}
              </p>
              <p style={{ margin: "0", color: "#9CA3AF", fontSize: "12px" }}>
                Applied on {new Date(app.appliedAt).toLocaleDateString()}
              </p>
            </div>

            <ApplicationStatusBadge status={app.status} />
          </div>
        </div>
      ))}
    </div>
  );
};

export default MyApplicationsPage;