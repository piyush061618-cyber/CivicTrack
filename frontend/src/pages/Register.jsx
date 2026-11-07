
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Eye,
  EyeOff,
  Leaf,
  Mail,
  LockKeyhole,
  UserRound,
  ShieldCheck,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import "./AuthPages.css";

function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState("");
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
      await register(name, email, password);
      navigate("/dashboard");
    } catch (err) {
      setError(
        err.response?.data?.message || "Registration failed. Please try again."
      );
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
            <span className="auth-kicker">BE PART OF THE CHANGE</span>

            <h1>
              Better places
              <br />
              begin with
              <br />
              <span>people like you.</span>
            </h1>

            <p>
              Join your community in bringing everyday civic problems
              to attention. Report an issue, follow its progress and
              help make public spaces better.
            </p>

            <div className="auth-visual-note">
              <ShieldCheck size={19} />
              <span>One account. A better way to raise your voice.</span>
            </div>
          </div>

          <div className="auth-visual-footer">
            <span>© {new Date().getFullYear()} CivicTrack</span>
            <span>Building better communities, together.</span>
          </div>
        </section>

        {/* RIGHT REGISTER FORM */}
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
              <span className="auth-form-eyebrow">JOIN CIVICTRACK</span>
              <h2>Create your account.</h2>
              <p>A few details are all we need to get you started.</p>
            </div>

            {error && (
              <div className="auth-error" role="alert">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="auth-form">
              <div className="auth-field">
                <label htmlFor="register-name">Full name</label>
                <div className="auth-input-wrap">
                  <UserRound size={18} />
                  <input
                    id="register-name"
                    type="text"
                    placeholder="Enter your full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    autoComplete="name"
                    required
                  />
                </div>
              </div>

              <div className="auth-field">
                <label htmlFor="register-email">Email address</label>
                <div className="auth-input-wrap">
                  <Mail size={18} />
                  <input
                    id="register-email"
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
                <label htmlFor="register-password">Password</label>
                <div className="auth-input-wrap">
                  <LockKeyhole size={18} />
                  <input
                    id="register-password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Minimum 8 characters"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    minLength={8}
                    autoComplete="new-password"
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
                <span className="auth-field-hint">
                  Use at least 8 characters for your password.
                </span>
              </div>

              <button
                type="submit"
                className="auth-submit-btn"
                disabled={loading}
              >
                {loading ? "Creating account..." : "Create my account"}
              </button>
            </form>

            <div className="auth-switch">
              Already have an account?
              <Link to="/login">Sign in</Link>
            </div>

            <div className="auth-bottom-note">
              <ShieldCheck size={16} />
              <span>Your details are used to manage your CivicTrack account.</span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Register;
