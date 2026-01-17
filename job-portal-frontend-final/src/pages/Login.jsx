import { useState, useContext } from "react";
import api from "../api/api";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import "./auth.css";

export default function Login() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });

  const submit = async () => {
    try {
      const res = await api.post("/auth/login", form);
      login(res.data);

      const role = res.data.user.role;
      if (role === "jobseeker") navigate("/jobs");
      else if (role === "employer") navigate("/employer");
      else navigate("/admin");
    } catch {
      alert("Invalid email or password");
    }
  };

  return (
    <div className="auth-bg">
      <div className="auth-glass">
        <h2>Welcome Back</h2>
        <p className="subtitle">Enter your credentials to continue</p>

        <div className="input-group">
          <input
            type="email"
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

        <button className="primary-btn" onClick={submit}>
          Sign In
        </button>

        <p className="switch-text">
          New here? <span onClick={() => navigate("/register")}>Create account</span>
        </p>
      </div>
    </div>
  );
}