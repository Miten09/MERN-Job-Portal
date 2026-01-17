import { useState, useContext, useEffect } from "react";
import api from "../api/api";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import "./auth.css";

export default function Register() {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [form, setForm] = useState({});

  useEffect(() => {
    if (user) {
      if (user.role === "jobseeker") navigate("/jobs", { replace: true });
      else if (user.role === "employer") navigate("/employer", { replace: true });
      else navigate("/admin", { replace: true });
    }
  }, [user, navigate]);

  const submit = async () => {
    try {
      await api.post("/auth/register", form);
      alert("Registered successfully");
      navigate("/", { replace: true });
    } catch {
      alert("Registration failed");
    }
  };

  return (
    <div className="auth-bg">
      <div className="auth-glass">
        <h2>Create Account</h2>
        <p className="subtitle">Join our professional network today</p>

        <div className="input-group">
          <input 
            placeholder="Full Name" 
            onChange={e => setForm({ ...form, name: e.target.value })} 
          />
        </div>

        <div className="input-group">
          <input 
            placeholder="Email address" 
            onChange={e => setForm({ ...form, email: e.target.value })} 
          />
        </div>

        <div className="input-group">
          <input 
            type="password" 
            placeholder="Password" 
            onChange={e => setForm({ ...form, password: e.target.value })} 
          />
        </div>

        <div className="input-group">
          <select onChange={e => setForm({ ...form, role: e.target.value })}>
            <option value="">Select Role</option>
            <option value="jobseeker">Job Seeker</option>
            <option value="employer">Employer</option>
            <option value="admin">Admin</option>
          </select>
        </div>

        <button className="primary-btn" onClick={submit}>
          Get Started
        </button>

        <p className="switch-text">
          Already have an account? <span onClick={() => navigate("/")}>Login</span>
        </p>
      </div>
    </div>
  );
}