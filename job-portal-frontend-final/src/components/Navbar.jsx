import { Link } from "react-router-dom";
import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import "./Navbar.css";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const [open, setOpen] = useState(false);

  return (
    <div className="navbar">
      <div className="logo">JobPortal</div>

      <div className="menu-toggle" onClick={() => setOpen(!open)}>
        <span />
        <span />
        <span />
      </div>

      <div className={`nav-links ${open ? "open" : ""}`}>
        {!user && (
          <>
            <Link to="/" className="nav-link" onClick={() => setOpen(false)}>Login</Link>
            <Link to="/register" className="nav-link" onClick={() => setOpen(false)}>Register</Link>
          </>
        )}

        {user && (
          <>
            {user.role === "jobseeker" && (
              <Link to="/jobs" className="nav-link" onClick={() => setOpen(false)}>Jobs</Link>
            )}

            {user.role === "employer" && (
              <>
                <Link to="/employer" className="nav-link" onClick={() => setOpen(false)}>Applications</Link>
                <Link to="/employer/post" className="nav-link" onClick={() => setOpen(false)}>Post Job</Link>
              </>
            )}

            {user.role === "admin" && (
              <Link to="/admin" className="nav-link" onClick={() => setOpen(false)}>Admin</Link>
            )}

            <button onClick={logout} className="logout-btn">
              Logout
            </button>
          </>
        )}
      </div>
    </div>
  );
}
