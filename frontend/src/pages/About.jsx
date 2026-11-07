
import {
  ArrowRight,
  Building2,
  Users,
  Eye,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import { Link } from "react-router-dom";

import PublicNavbar from "../components/PublicNavbar";
import "./PublicPages.css";

const problemAreas = [
  {
    title: "Roads and potholes",
    description:
      "Report damaged roads, potholes and unsafe public pathways.",
    image:
      "https://images.unsplash.com/photo-1469510090920-fd33379d1f7c?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    alt: "Urban road and surrounding infrastructure",
    icon: MapPin,
  },
  {
    title: "Public infrastructure",
    description:
      "Bring attention to damaged public facilities, streetlights and footpaths.",
    image:
      "https://images.unsplash.com/photo-1762247019055-f0170f1c7245?q=80&w=1062&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    alt: "Urban buildings and public infrastructure",
    icon: Building2,
  },
  {
    title: "Waste management",
    description:
      "Report overflowing bins and garbage in public areas.",
    image:
      "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=900&q=85",
    alt: "Waste and recycling management",
    icon: Users,
  },
];

export default function About() {
  return (
    <div className="public-page">
      <PublicNavbar />

      <section className="about-hero">
        <div className="public-container">
          <span className="public-eyebrow">ABOUT CIVICTRACK</span>
          <h1>
            Better communities
            <br />
            <span>start with participation.</span>
          </h1>
          <p>
            CivicTrack gives citizens a simple way to report public
            infrastructure problems and follow what happens next.
          </p>
        </div>
      </section>

      <section className="about-intro-section">
        <div className="public-container about-intro-grid">
          <div>
            <span className="public-eyebrow">WHY WE EXIST</span>
            <h2>Everyday problems should not go unnoticed.</h2>
          </div>

          <div className="about-intro-copy">
            <p>
              A damaged road, a broken streetlight or garbage left
              unattended can affect an entire neighbourhood. But
              reporting these problems is not always easy.
            </p>
            <p>
              CivicTrack aims to make that process simpler. Citizens
              can submit a complaint with its location and supporting
              details, then follow its progress through the platform.
            </p>
          </div>
        </div>
      </section>

      <section className="about-problems-section">
        <div className="public-container">
          <div className="home-section-heading">
            <span className="public-eyebrow">WHAT WE FOCUS ON</span>
            <h2>Issues that affect everyday life</h2>
            <p>
              A place to bring common public infrastructure concerns
              to attention.
            </p>
          </div>

          <div className="about-problems-grid">
            {problemAreas.map((problem) => {
              const Icon = problem.icon;

              return (
                <article
                  className="about-problem-card"
                  key={problem.title}
                >
                  <div className="about-problem-image">
                    <img
                      src={problem.image}
                      alt={problem.alt}
                      loading="lazy"
                    />
                  </div>

                  <div className="about-problem-content">
                    <Icon size={23} className="about-problem-icon" />
                    <h3>{problem.title}</h3>
                    <p>{problem.description}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="about-mission-section">
        <div className="public-container about-mission-inner">
          <div>
            <span className="public-eyebrow">OUR APPROACH</span>
            <h2>Simple reporting. Clear updates. Better awareness.</h2>
            <p>
              We believe that citizens should be able to raise
              concerns without unnecessary complexity. CivicTrack
              brings reporting, location details and complaint status
              into one accessible platform.
            </p>
          </div>

          <div className="about-values">
            <div className="about-value">
              <ShieldCheck size={23} />
              <div>
                <h3>Accountability</h3>
                <p>Keep track of complaints and their progress.</p>
              </div>
            </div>

            <div className="about-value">
              <Eye size={23} />
              <div>
                <h3>Transparency</h3>
                <p>Make complaint status easier to understand.</p>
              </div>
            </div>

            <div className="about-value">
              <Users size={23} />
              <div>
                <h3>Citizen participation</h3>
                <p>Give people a simple way to raise local concerns.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="about-cta-section">
        <div className="public-container about-cta">
          <h2>Notice something that needs attention?</h2>
          <p>
            Be part of the change. Report a civic issue and help make
            your community better.
          </p>
          <Link to="/register" className="public-primary-btn">
            Get Started <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      <footer className="public-footer">
        <div className="public-container">
          <div className="public-footer-main">
            <div className="public-footer-brand">
              <div className="public-brand footer-brand">
                <span className="public-brand-icon">
                  <Building2 size={21} />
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
