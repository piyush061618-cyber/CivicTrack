
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Camera,
  ClipboardList,
  CheckCircle2,
  Clock3,
  MapPin,
  Leaf,
  MessageSquare,
  ShieldCheck,
} from "lucide-react";

import API from "../services/api";
import { useAuth } from "../context/AuthContext";
import PublicNavbar from "../components/PublicNavbar";
import "./PublicPages.css";

export default function Home() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [stats, setStats] = useState({
    total: 0,
    resolved: 0,
    inProgress: 0,
  });

  const [loadingStats, setLoadingStats] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await API.get("/complaints/map");

        const reports = Array.isArray(response.data)
          ? response.data
          : response.data?.complaints || response.data?.reports || [];

        const resolved = reports.filter(
          (item) => item.status?.toLowerCase() === "resolved"
        ).length;

        const inProgress = reports.filter((item) =>
          ["in progress", "under review"].includes(
            item.status?.toLowerCase()
          )
        ).length;

        setStats({
          total: reports.length,
          resolved,
          inProgress,
        });
      } catch (error) {
        console.error("Unable to load public statistics:", error);
      } finally {
        setLoadingStats(false);
      }
    };

    fetchStats();
  }, []);

  const handleReportClick = () => {
    if (!user) {
      navigate("/login");
      return;
    }

    navigate(
      user.role === "admin" ? "/admin" : "/report-issue"
    );
  };

  const handleTrackClick = () => {
    if (!user) {
      navigate("/login");
      return;
    }

    navigate(
      user.role === "admin" ? "/admin" : "/my-reports"
    );
  };

  return (
    <div className="public-page">
      <PublicNavbar />

      {/* HERO */}
      <section className="home-hero">
        <div className="public-container home-hero-inner">
          <div className="home-hero-content">
            <span className="home-eyebrow">
              <Leaf size={15} />
              A better community starts with us
            </span>

            <h1>
              A cleaner, safer
              <br />
              and better city.
              <br />
              <span>Together.</span>
            </h1>

            <p>
              Have you noticed a pothole, damaged streetlight or
              overflowing garbage? Let your local community know.
              Report civic problems and follow their progress with
              CivicTrack.
            </p>

            <div className="home-hero-actions">
              <button
                className="public-primary-btn"
                onClick={handleReportClick}
              >
                Report an Issue
                <ArrowRight size={18} />
              </button>

              <button
                className="public-outline-btn"
                onClick={handleTrackClick}
              >
                Track a Complaint
              </button>
            </div>

            <div className="home-trust-note">
              <ShieldCheck size={17} />
              <span>Your report helps make public spaces better.</span>
            </div>
          </div>

          <div className="home-hero-visual">
            <img
              src="https://plus.unsplash.com/premium_photo-1754251220874-26cde1598941?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
              alt="A peaceful city street"
            />
            <div className="home-image-caption">
              <span className="home-caption-dot"></span>
              Better streets begin with people who care.
            </div>
          </div>
        </div>
      </section>

      {/* STATISTICS */}
      <section className="home-stats-section">
        <div className="public-container">
          <div className="home-section-heading">
            <span className="public-eyebrow">OUR COMMUNITY</span>
            <h2>Small actions. Real improvements.</h2>
            <p>
              Every report is a step towards a better public space.
            </p>
          </div>

          <div className="home-stats-grid">
            <div className="home-stat-card">
              <div className="home-stat-icon blue">
                <ClipboardList size={25} />
              </div>
              <div>
                <h3>
                  {loadingStats ? "—" : stats.total.toLocaleString("en-IN")}
                </h3>
                <p>Total Reports</p>
              </div>
            </div>

            <div className="home-stat-card">
              <div className="home-stat-icon green">
                <CheckCircle2 size={25} />
              </div>
              <div>
                <h3>
                  {loadingStats
                    ? "—"
                    : stats.resolved.toLocaleString("en-IN")}
                </h3>
                <p>Issues Resolved</p>
              </div>
            </div>

            <div className="home-stat-card">
              <div className="home-stat-icon orange">
                <Clock3 size={25} />
              </div>
              <div>
                <h3>
                  {loadingStats
                    ? "—"
                    : stats.inProgress.toLocaleString("en-IN")}
                </h3>
                <p>Under Process</p>
              </div>
            </div>
          </div>

          <p className="home-stats-note">
            Statistics are based on complaints currently available on
            CivicTrack.
          </p>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="home-how-section">
        <div className="public-container">
          <div className="home-section-heading">
            <span className="public-eyebrow">SIMPLE AND TRANSPARENT</span>
            <h2>How CivicTrack works</h2>
            <p>Three simple steps to make your voice count.</p>
          </div>

          <div className="home-steps-grid">
            <div className="home-step">
              <div className="home-step-number">01</div>
              <div className="home-step-icon">
                <Camera size={25} />
              </div>
              <h3>Report the problem</h3>
              <p>
                Take a photo, describe the issue and share where it
                happened.
              </p>
            </div>

            <div className="home-step-connector">
              <ArrowRight size={23} />
            </div>

            <div className="home-step">
              <div className="home-step-number">02</div>
              <div className="home-step-icon">
                <ClipboardList size={25} />
              </div>
              <h3>Follow its progress</h3>
              <p>
                Check your complaint and see status updates as the
                issue is reviewed.
              </p>
            </div>

            <div className="home-step-connector">
              <ArrowRight size={23} />
            </div>

            <div className="home-step">
              <div className="home-step-number">03</div>
              <div className="home-step-icon">
                <CheckCircle2 size={25} />
              </div>
              <h3>See the difference</h3>
              <p>
                Follow the issue until it is resolved and help improve
                your neighbourhood.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT PREVIEW */}
      <section className="home-about-section">
        <div className="public-container home-about-inner">
          <div className="home-about-image">
            <img
              src="https://images.unsplash.com/photo-1555332487-5a8eec9d6c30?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
              alt="Urban public infrastructure"
            />
          </div>

          <div className="home-about-content">
            <span className="public-eyebrow">ABOUT CIVICTRACK</span>
            <h2>Public problems deserve public attention.</h2>
            <p>
              CivicTrack is a citizen-focused platform that makes it
              easier to report problems in public spaces. It brings
              citizens and complaint management together in one place.
            </p>
            <p>
              From damaged roads to waste management, we want to make
              reporting easier and complaint progress more transparent.
            </p>

            <Link to="/about" className="public-text-link">
              Know more about us <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* FEEDBACK */}
      <section className="home-feedback-section">
        <div className="public-container">
          <div className="home-feedback-card">
            <div className="home-feedback-icon">
              <MessageSquare size={28} />
            </div>

            <div className="home-feedback-content">
              <span className="public-eyebrow">YOUR VOICE MATTERS</span>
              <h2>Help us make CivicTrack better.</h2>
              <p>
                Have a suggestion or an idea? We would like to hear
                from you. Your feedback helps us improve the way civic
                issues are reported and tracked.
              </p>
            </div>

            <Link to={user ? "/dashboard" : "/login"} className="public-primary-btn">
              Share Your Feedback <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="public-footer">
        <div className="public-container">
          <div className="public-footer-main">
            <div className="public-footer-brand">
              <div className="public-brand footer-brand">
                <span className="public-brand-icon">
                  <Leaf size={22} />
                </span>
                <span>CivicTrack</span>
              </div>
              <p>
                A small step towards cleaner streets and better
                communities.
              </p>
            </div>

            <div className="public-footer-links">
              <Link to="/">Home</Link>
              <Link to="/about">About</Link>
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
            </div>
          </div>

          <div className="public-footer-bottom">
            <span>© {new Date().getFullYear()} CivicTrack</span>
            <span>Building a better tomorrow, together.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
