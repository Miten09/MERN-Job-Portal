import { useEffect, useState } from "react";
import api from "../api/api";
import "./employer.css";

export default function EmployerDashboard() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const res = await api.get("/applications/employer");
        setApplications(res.data);
      } catch {
        alert("Failed to load applications");
      } finally {
        setLoading(false);
      }
    };
    fetchApplications();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      await api.put(`/applications/status/${id}`, { status });
      setApplications(prev =>
        prev.map(app =>
          app._id === id ? { ...app, status } : app
        )
      );
    } catch {
      alert("Status update failed");
    }
  };

  if (loading) return <h3 className="loading">Loading applications...</h3>;

  return (
    <div className="employer-page">
      <div className="employer-header">
        <h2>Employer Dashboard</h2>
        <p>Manage applications for your job postings</p>
      </div>

      {applications.length === 0 && (
        <p className="empty">No applications received yet</p>
      )}

      <div className="applications-grid">
        {applications.map(app => (
          <div key={app._id} className="app-card">
            <div className="app-top">
              <h3>{app.job?.title}</h3>
              <span className={`status ${app.status}`}>
                {app.status}
              </span>
            </div>

            <p className="meta">
              <b>Applicant:</b> {app.applicant?.name}
            </p>
            <p className="meta">
              <b>Email:</b> {app.applicant?.email}
            </p>

            <div className="actions">
              <button
                className="btn shortlist"
                onClick={() => updateStatus(app._id, "shortlisted")}
              >
                Shortlist
              </button>

              <button
                className="btn reject"
                onClick={() => updateStatus(app._id, "rejected")}
              >
                Reject
              </button>

              <button
                className="btn select"
                onClick={() => updateStatus(app._id, "selected")}
              >
                Select
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
