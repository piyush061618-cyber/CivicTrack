
import { Link, NavLink } from "react-router-dom";
import { Leaf } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import "../pages/PublicPages.css";

export default function PublicNavbar() {
  const { user, logout } = useAuth();

  const dashboardPath =
    user?.role === "admin" ? "/admin" : "/dashboard";

  const handleLogout = async () => {
    await logout();
  };

  return (
    <header className="public-navbar">
      <div className="public-nav-inner">
        <Link to="/" className="public-brand">
          <span className="public-brand-icon">
            <Leaf size={23} />
          </span>
          <span>CivicTrack</span>
        </Link>

        <nav className="public-nav-links">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive ? "public-nav-link active" : "public-nav-link"
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/about"
            className={({ isActive }) =>
              isActive ? "public-nav-link active" : "public-nav-link"
            }
          >
            About
          </NavLink>
        </nav>

        <div className="public-nav-actions">
          {user ? (
            <>
              <Link to={dashboardPath} className="public-login-btn">
                Dashboard
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="public-register-btn"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="public-login-btn">
                Login
              </Link>
              <Link to="/register" className="public-register-btn">
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
