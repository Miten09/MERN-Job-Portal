import { useEffect, useState } from "react";
import api from "../api/api";
import { useNavigate } from "react-router-dom";
import "./jobseeker.css";

export default function JobSearch() {
  const [jobs, setJobs] = useState([]);
  const [myApplications, setMyApplications] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    api.get("/jobs/approved").then(res => setJobs(res.data));
    api.get("/applications/my").then(res => setMyApplications(res.data));
  }, []);

  return (
    <div className="jobs-page">
      <div className="jobs-header">
        <h2>Find Your Next Job 🚀</h2>
        <p>Explore verified opportunities from top companies</p>
      </div>

      <div className="jobs-grid">
        {jobs.map(job => {
          const alreadyApplied = myApplications.find(
            a => a.job?._id === job._id
          );

          return (
            <div key={job._id} className="job-card">
              <div className="job-top">
                <h3>{job.title}</h3>
                <span className="company">{job.company}</span>
              </div>

              <p className="job-desc">{job.description}</p>

              {!alreadyApplied && (
                <button
                  className="apply-btn"
                  onClick={() => navigate(`/apply/${job._id}`)}
                >
                  Apply Now
                </button>
              )}

              {alreadyApplied && (
                <span
                  className={`status-badge ${alreadyApplied.status}`}
                >
                  {statusText(alreadyApplied.status)}
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

const statusText = (status) => {
  if (status === "selected") return "🎉 Selected";
  if (status === "rejected") return "❌ Rejected";
  if (status === "shortlisted") return "⏳ Shortlisted";
  return "📨 Applied";
};
