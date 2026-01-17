import { useState } from "react";
import api from "../api/api";
import { useNavigate } from "react-router-dom";
import "./employer.css";

export default function EmployerJobPost() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    description: "",
    company: ""
  });

  const submitJob = async () => {
    if (!form.title || !form.description || !form.company) {
      alert("All fields required");
      return;
    }

    try {
      await api.post("/jobs/post", form);
      alert("Job posted. Waiting for admin approval.");
      navigate("/employer");
    } catch {
      alert("Failed to post job");
    }
  };

  return (
    <div className="post-wrapper">
      <div className="post-card">
        <h2>Post a New Job</h2>
        <p>Create a new opportunity for candidates</p>

        <input
          placeholder="Job Title"
          value={form.title}
          onChange={e => setForm({ ...form, title: e.target.value })}
        />

        <textarea
          placeholder="Job Description"
          rows={4}
          value={form.description}
          onChange={e =>
            setForm({ ...form, description: e.target.value })
          }
        />

        <input
          placeholder="Company Name"
          value={form.company}
          onChange={e =>
            setForm({ ...form, company: e.target.value })
          }
        />

        <button onClick={submitJob}>Post Job</button>
      </div>
    </div>
  );
}
