
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Eye,
  EyeOff,
  Leaf,
  Mail,
  LockKeyhole,
  ShieldCheck,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import "./AuthPages.css";

function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const user = await login(email, password);

      navigate(user.role === "admin" ? "/admin" : "/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed. Please check your details.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-layout">
        {/* LEFT VISUAL PANEL */}
        <section className="auth-visual">
          <div className="auth-visual-image"></div>
          <div className="auth-visual-overlay"></div>

          <Link to="/" className="auth-brand">
            <span className="auth-brand-icon">
              <Leaf size={23} />
            </span>
            <span>CivicTrack</span>
          </Link>

          <div className="auth-visual-content">
            <span className="auth-kicker">A BETTER COMMUNITY STARTS HERE</span>

            <h1>
              Your city.
              <br />
              Your voice.
              <br />
              <span>Your impact.</span>
            </h1>

            <p>
              Every small report can make a difference. Sign in to
              follow your complaints and stay connected with your
              community.
            </p>

            <div className="auth-visual-note">
              <ShieldCheck size={19} />
              <span>Making civic reporting simpler and more transparent.</span>
            </div>
          </div>

          <div className="auth-visual-footer">
            <span>© {new Date().getFullYear()} CivicTrack</span>
            <span>Building better communities, together.</span>
          </div>
        </section>

        {/* RIGHT LOGIN FORM */}
        <section className="auth-form-section">
          <Link to="/" className="auth-back-link">
            <ArrowLeft size={16} />
            Back to home
          </Link>

          <div className="auth-form-wrap">
            <div className="auth-mobile-brand">
              <span className="auth-brand-icon">
                <Leaf size={22} />
              </span>
              <span>CivicTrack</span>
            </div>

            <div className="auth-heading">
              <span className="auth-form-eyebrow">WELCOME BACK</span>
              <h2>Good to see you again.</h2>
              <p>Sign in to continue to your CivicTrack account.</p>
            </div>

            {error && (
              <div className="auth-error" role="alert">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="auth-form">
              <div className="auth-field">
                <label htmlFor="login-email">Email address</label>
                <div className="auth-input-wrap">
                  <Mail size={18} />
                  <input
                    id="login-email"
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    autoComplete="email"
                    required
                  />
                </div>
              </div>

              <div className="auth-field">
                <div className="auth-label-row">
                  <label htmlFor="login-password">Password</label>
                </div>

                <div className="auth-input-wrap">
                  <LockKeyhole size={18} />
                  <input
                    id="login-password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    autoComplete="current-password"
                    required
                  />

                  <button
                    type="button"
                    className="auth-password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="auth-submit-btn"
                disabled={loading}
              >
                {loading ? "Signing in..." : "Sign in to your account"}
              </button>
            </form>

            <div className="auth-switch">
              Don't have an account?
              <Link to="/register">Create an account</Link>
            </div>

            <div className="auth-bottom-note">
              <ShieldCheck size={16} />
              <span>Your account helps you manage and track your reports.</span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Login;
