import { useEffect, useState } from "react";
import api from "../api/api";
import "./admin.css";

export default function AdminDashboard() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    api.get("/jobs/all").then(res => setJobs(res.data));
  }, []);

  const approveJob = async (id) => {
    await api.put(`/admin/approve/${id}`);
    setJobs(prev =>
      prev.map(j =>
        j._id === id ? { ...j, isApproved: true } : j
      )
    );
  };

  const pendingCount = jobs.filter(j => !j.isApproved).length;
  const approvedCount = jobs.filter(j => j.isApproved).length;

  return (
    <div className="admin-page">
      {/* HEADER */}
      <div className="admin-header">
        <h2>Admin Dashboard</h2>
        <p>Manage and approve job postings</p>
      </div>

      {/* STATS */}
      <div className="admin-stats">
        <div className="stat-card pending">
          <h3>{pendingCount}</h3>
          <p>Pending Jobs</p>
        </div>
        <div className="stat-card approved">
          <h3>{approvedCount}</h3>
          <p>Approved Jobs</p>
        </div>
      </div>

      {/* JOB LIST */}
      <div className="job-list">
        {jobs.map(job => (
          <div key={job._id} className="job-card">
            <div className="job-top">
              <h3>{job.title}</h3>
              <span
                className={`status-badge ${
                  job.isApproved ? "approved" : "pending"
                }`}
              >
                {job.isApproved ? "Approved" : "Pending"}
              </span>
            </div>

            <p className="job-desc">{job.description}</p>

            <div className="job-meta">
              <span><b>Company:</b> {job.company}</span>
              <span>
                <b>Posted By:</b> {job.postedBy?.name}
              </span>
            </div>

            {!job.isApproved && (
              <button
                className="approve-btn"
                onClick={() => approveJob(job._id)}
              >
                Approve Job
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
