import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import api from "../api/api";
import "./jobseeker.css";

export default function ApplyJob() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [resume, setResume] = useState(null);
  const [loading, setLoading] = useState(false);

  const submitApplication = async () => {
    if (!resume) {
      alert("Please upload resume");
      return;
    }

    const formData = new FormData();
    formData.append("job", id);
    formData.append("resume", resume);

    try {
      setLoading(true);
      await api.post("/applications/apply", formData);
      alert("Application submitted successfully 🎉");
      navigate("/jobs");
    } catch {
      alert("Failed to apply");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="apply-bg">
      <div className="apply-card">
        <h2>Apply for Job</h2>
        <p>Upload your resume and take the next step</p>

        <label className="file-upload">
          <input
            type="file"
            accept=".pdf,.doc,.docx"
            onChange={e => setResume(e.target.files[0])}
          />
          {resume ? resume.name : "📄 Upload Resume"}
        </label>

        <button onClick={submitApplication} disabled={loading}>
          {loading ? "Submitting..." : "Submit Application"}
        </button>
      </div>
    </div>
  );
}
