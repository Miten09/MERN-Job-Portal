import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import "./Navbar.css";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/", { replace: true });
  };

  return (
    <header className="navbar">
      {/* LOGO */}
      <div className="logo" onClick={() => navigate("/")}>
        JobPortal
      </div>

      {/* NAV LINKS */}
      <nav className="nav-links">
        {!user && (
          <>
            <Link to="/" className="nav-link">
              Login
            </Link>
            <Link to="/register" className="nav-link">
              Register
            </Link>
          </>
        )}

        {user && (
          <>
            {user.role === "jobseeker" && (
              <Link to="/jobs" className="nav-link">
                Jobs
              </Link>
            )}

            {user.role === "employer" && (
              <>
                <Link to="/employer" className="nav-link">
                  Applications
                </Link>
                <Link to="/employer/post" className="nav-link">
                  Post Job
                </Link>
              </>
            )}

            {user.role === "admin" && (
              <Link to="/admin" className="nav-link">
                Admin
              </Link>
            )}

            <button className="logout-btn" onClick={handleLogout}>
              Logout
            </button>
          </>
        )}
      </nav>
    </header>
  );
}
