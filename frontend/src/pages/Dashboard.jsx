
// import { Link } from "react-router-dom";
// import { useAuth } from "../context/AuthContext";

// function Dashboard() {
//   const { user, logout } = useAuth();

//   return (
//     <div className="dashboard">

//       <header className="dashboard-header">
//         <div>
//           <h1>CivicTrack</h1>
//           <p>Citizen Portal</p>
//         </div>

//         <button onClick={logout}>
//           Logout
//         </button>
//       </header>

//       <section className="welcome-section">
//         <h1>Welcome, {user?.name}!</h1>

//         <p>
//           Together, we can make our community
//           cleaner, safer and better.
//         </p>
//       </section>
//        <div className="map-actions">
//          <Link to="/map" className="action-card">
//   <h3>Explore Issue Map</h3>
//   <p>View infrastructure complaints across the map.</p>
// </Link>
//        </div>
//       <div className="dashboard-actions">
       
//         <Link to="/report-issue" className="action-card">
//           <h2>+ Report an Issue</h2>
//           <p>
//             Report potholes, garbage, broken
//             streetlights and other problems.
//           </p>
//         </Link>

//         <Link to="/my-reports" className="action-card">
//           <h2>My Reports</h2>
//           <p>
//             View your submitted complaints
//             and track their progress.
//           </p>
//         </Link>

//       </div>

//     </div>
//   );
// }

// export default Dashboard;

import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  FileText,
  MapPin,
  LogOut,
  Plus,
  Search,
  Menu,
  X,
  ClipboardList,
  Clock3,
  CircleCheck,
  AlertCircle,
  ArrowRight,
  ChevronRight,
  Map as MapIcon,
  Loader2,
  Leaf
} from "lucide-react";

import {
  MapContainer,
  TileLayer,
  CircleMarker,
  useMap
} from "react-leaflet";

import "leaflet/dist/leaflet.css";

import API from "../services/api";
import { useAuth } from "../context/AuthContext";

const statusStyles = {
  Pending: "pending",
  "Under Review": "review",
  "In Progress": "progress",
  Resolved: "resolved",
  Rejected: "rejected"
};

const formatDate = (date) => {
  if (!date) return "Date unavailable";

  return new Date(date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric"
  });
};

const getCoordinates = (complaint) => {
  const coordinates = complaint.location?.coordinates;

  if (!Array.isArray(coordinates) || coordinates.length !== 2) {
    return null;
  }

  const [longitude, latitude] = coordinates;

  if (
    !Number.isFinite(latitude) ||
    !Number.isFinite(longitude)
  ) {
    return null;
  }

  return [latitude, longitude];
};

// Automatically zoom to complaint markers.
function DashboardMapBounds({ reports }) {
  const map = useMap();

  useEffect(() => {
    const points = reports
      .map(getCoordinates)
      .filter(Boolean);

    if (points.length === 1) {
      map.setView(points[0], 14);
    } else if (points.length > 1) {
      map.fitBounds(points, {
        padding: [25, 25],
        maxZoom: 14
      });
    }
  }, [reports, map]);

  return null;
}

function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [reports, setReports] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Fetch the logged-in user's complaints.
  useEffect(() => {
    const fetchReports = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await API.get("/complaints/my");

        setReports(response.data.complaints || []);
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Unable to load your reports."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchReports();
  }, []);

  // Calculate dashboard statistics.
  const stats = useMemo(() => {
    const total = reports.length;

    const inProgress = reports.filter(
      (report) => report.status === "In Progress"
    ).length;

    const resolved = reports.filter(
      (report) => report.status === "Resolved"
    ).length;

    const pending = reports.filter(
      (report) =>
        report.status === "Pending" ||
        report.status === "Under Review"
    ).length;

    return {
      total,
      inProgress,
      resolved,
      pending
    };
  }, [reports]);

  // Filter recent reports using the search field.
  const filteredReports = useMemo(() => {
    const query = search.trim().toLowerCase();

    return [...reports]
      .sort(
        (a, b) =>
          new Date(b.createdAt) - new Date(a.createdAt)
      )
      .filter((report) => {
        if (!query) return true;

        return [
          report.title,
          report.complaintId,
          report.category,
          report.status,
          report.description
        ]
          .filter(Boolean)
          .some((value) =>
            String(value).toLowerCase().includes(query)
          );
      })
      .slice(0, 5);
  }, [reports, search]);

  // Monthly report statistics.
  const monthlyStats = useMemo(() => {
    const now = new Date();

    const thisMonth = reports.filter((report) => {
      const date = new Date(report.createdAt);

      return (
        date.getMonth() === now.getMonth() &&
        date.getFullYear() === now.getFullYear()
      );
    }).length;

    const previousMonthDate = new Date(
      now.getFullYear(),
      now.getMonth() - 1,
      1
    );

    const lastMonth = reports.filter((report) => {
      const date = new Date(report.createdAt);

      return (
        date.getMonth() === previousMonthDate.getMonth() &&
        date.getFullYear() === previousMonthDate.getFullYear()
      );
    }).length;

    const resolutionRate =
      reports.length === 0
        ? 0
        : Math.round((stats.resolved / reports.length) * 100);

    return {
      thisMonth,
      lastMonth,
      resolutionRate
    };
  }, [reports, stats.resolved]);

  const maxMonthlyCount = Math.max(
    monthlyStats.thisMonth,
    monthlyStats.lastMonth,
    1
  );

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/login");
    } catch (err) {
      console.error("Logout error:", err);
    }
  };

  const firstName = user?.name
    ? user.name.trim().split(" ")[0]
    : "Citizen";

  return (
    <div className="ct-dashboard">

      {/* MOBILE SIDEBAR OVERLAY */}
      {sidebarOpen && (
        <button
          className="ct-sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
          aria-label="Close navigation"
        />
      )}

      {/* SIDEBAR */}
      <aside className={`ct-sidebar ${sidebarOpen ? "open" : ""}`}>

        <div className="ct-brand">
          <div className="ct-brand-icon">
            <Leaf size={25} />
          </div>

          <span>CivicTrack</span>

          <button
            className="ct-mobile-close"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
          >
            <X size={21} />
          </button>
        </div>

        <Link
          to="/report-issue"
          className="ct-report-button"
          onClick={() => setSidebarOpen(false)}
        >
          <Plus size={19} />
          <span>Report an Issue</span>
        </Link>

        <nav className="ct-navigation">

          <Link
            to="/dashboard"
            className="ct-nav-link active"
            onClick={() => setSidebarOpen(false)}
          >
            <LayoutDashboard size={20} />
            <span>Dashboard</span>
          </Link>

          <Link
            to="/my-reports"
            className="ct-nav-link"
            onClick={() => setSidebarOpen(false)}
          >
            <FileText size={20} />
            <span>My Reports</span>
          </Link>

          <Link
            to="/map"
            className="ct-nav-link"
            onClick={() => setSidebarOpen(false)}
          >
            <MapPin size={20} />
            <span>Issue Map</span>
          </Link>

        </nav>

        <div className="ct-sidebar-bottom">

          <div className="ct-sidebar-message">
            <div className="ct-city-icon">
              <Leaf size={35} />
            </div>

            <h4>Together for a Better City</h4>
            <span></span>
          </div>

          <button
            type="button"
            className="ct-nav-link ct-logout"
            onClick={handleLogout}
          >
            <LogOut size={20} />
            <span>Log Out</span>
          </button>

        </div>

      </aside>

      {/* MAIN AREA */}
      <main className="ct-main">

        {/* TOPBAR */}
        <header className="ct-topbar">

          <button
            className="ct-menu-button"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open navigation"
          >
            <Menu size={23} />
          </button>

          <div className="ct-search">

            <Search size={19} />

            <input
              type="text"
              placeholder="Search your reports..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            {search && (
              <button
                onClick={() => setSearch("")}
                aria-label="Clear search"
              >
                <X size={17} />
              </button>
            )}

          </div>

          <div className="ct-user-area">

            <div className="ct-avatar">
              {firstName.charAt(0).toUpperCase()}
            </div>

            <div className="ct-user-info">
              <strong>{user?.name || "Citizen"}</strong>
              <span>Citizen</span>
            </div>

          </div>

        </header>

        {/* DASHBOARD CONTENT */}
        <div className="ct-content">

          {/* WELCOME */}
          <section className="ct-welcome">

            <div>
              <p className="ct-welcome-label">
                CITIZEN PORTAL
              </p>

              <h1>Hello, {firstName}!</h1>

              <p>
                Together, we can build a cleaner and safer city.
              </p>
            </div>

            <div className="ct-welcome-art">
              <Leaf size={105} strokeWidth={0.8} />
            </div>

          </section>

          {/* ERROR */}
          {error && (
            <div className="ct-error">
              <AlertCircle size={18} />
              {error}
            </div>
          )}

          {/* STAT CARDS */}
          <section className="ct-stats-grid">

            <div className="ct-stat-card">
              <div className="ct-stat-icon total">
                <ClipboardList size={25} />
              </div>

              <div>
                <h2>{loading ? "—" : stats.total}</h2>
                <p>Total Reports</p>
              </div>
            </div>

            <div className="ct-stat-card">
              <div className="ct-stat-icon progress">
                <Clock3 size={25} />
              </div>

              <div>
                <h2>{loading ? "—" : stats.inProgress}</h2>
                <p>In Progress</p>
              </div>
            </div>

            <div className="ct-stat-card">
              <div className="ct-stat-icon resolved">
                <CircleCheck size={25} />
              </div>

              <div>
                <h2>{loading ? "—" : stats.resolved}</h2>
                <p>Resolved</p>
              </div>
            </div>

            <div className="ct-stat-card">
              <div className="ct-stat-icon pending">
                <AlertCircle size={25} />
              </div>

              <div>
                <h2>{loading ? "—" : stats.pending}</h2>
                <p>Pending</p>
              </div>
            </div>

          </section>

          {/* DASHBOARD LOWER GRID */}
          <section className="ct-dashboard-grid">

            {/* RECENT REPORTS */}
            <div className="ct-panel ct-recent-panel">

              <div className="ct-panel-header">

                <div>
                  <h2>
                    <ClipboardList size={23} />
                    Your Recent Reports
                  </h2>

                  <p>Track the progress of your complaints</p>
                </div>

                <Link
                  to="/my-reports"
                  className="ct-view-all"
                >
                  View All
                  <ArrowRight size={17} />
                </Link>

              </div>

              {loading ? (
                <div className="ct-loading">
                  <Loader2 className="ct-spin" size={25} />
                  Loading your reports...
                </div>
              ) : filteredReports.length === 0 ? (
                <div className="ct-empty">

                  <div className="ct-empty-icon">
                    <FileText size={30} />
                  </div>

                  <h3>
                    {search
                      ? "No matching reports"
                      : "No reports yet"}
                  </h3>

                  <p>
                    {search
                      ? "Try another search term."
                      : "Your submitted complaints will appear here."}
                  </p>

                  {!search && (
                    <Link
                      to="/report-issue"
                      className="ct-empty-button"
                    >
                      <Plus size={17} />
                      Report your first issue
                    </Link>
                  )}

                </div>
              ) : (
                <div className="ct-reports-list">

                  {filteredReports.map((report) => {
                    const image = report.images?.[0]?.url;

                    const statusClass =
                      statusStyles[report.status] || "pending";

                    const coordinates = getCoordinates(report);

                    return (
                      <div
                        className="ct-report-row"
                        key={report._id}
                      >

                        <div className="ct-report-thumbnail">

                          {image ? (
                            <img
                              src={image}
                              alt={report.title}
                            />
                          ) : (
                            <div className="ct-no-image">
                              <FileText size={25} />
                            </div>
                          )}

                        </div>

                        <div className="ct-report-details">

                          <h3>{report.title}</h3>

                          <p className="ct-report-location">
                            <MapPin size={14} />

                            {coordinates
                              ? `${coordinates[0].toFixed(4)}, ${coordinates[1].toFixed(4)}`
                              : report.category}
                          </p>

                          <span className="ct-report-category">
                            {report.category}
                          </span>

                        </div>

                        <span
                          className={`ct-status ${statusClass}`}
                        >
                          {report.status}
                        </span>

                        <span className="ct-report-date">
                          {formatDate(report.createdAt)}
                        </span>

                        <Link
                          to="/my-reports"
                          className="ct-report-arrow"
                          aria-label="View reports"
                        >
                          <ChevronRight size={21} />
                        </Link>

                      </div>
                    );
                  })}

                </div>
              )}

            </div>

            {/* RIGHT COLUMN */}
            <div className="ct-right-column">

              {/* MAP PANEL */}
              <div className="ct-panel ct-map-panel">

                <div className="ct-panel-header">

                  <div>
                    <h2>
                      <MapPin size={22} />
                      Issue Map
                    </h2>
                  </div>

                  <Link
                    to="/map"
                    className="ct-map-button"
                  >
                    View Map
                    <ArrowRight size={15} />
                  </Link>

                </div>

                <div className="ct-mini-map">

                  <MapContainer
                    center={[20.5937, 78.9629]}
                    zoom={5}
                    scrollWheelZoom={false}
                    dragging={true}
                    className="ct-leaflet-map"
                  >

                    <TileLayer
                      attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                      url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    />

                    <DashboardMapBounds reports={reports} />

                    {reports.map((report) => {
                      const coordinates = getCoordinates(report);

                      if (!coordinates) return null;

                      return (
                        <CircleMarker
                          key={report._id}
                          center={coordinates}
                          radius={7}
                          pathOptions={{
                            color: "#ffffff",
                            weight: 2,
                            fillColor: "#299c7c",
                            fillOpacity: 0.9
                          }}
                        />
                      );
                    })}

                  </MapContainer>

                </div>

              </div>

              {/* STATISTICS PANEL */}
              <div className="ct-panel ct-statistics-panel">

                <div className="ct-panel-header">

                  <div>
                    <h2>
                      <MapIcon size={22} />
                      Report Statistics
                    </h2>

                    <p>Your reporting activity</p>
                  </div>

                </div>

                {[
                  {
                    label: "This Month",
                    value: monthlyStats.thisMonth,
                    suffix: "reports",
                    width: (monthlyStats.thisMonth / maxMonthlyCount) * 100
                  },
                  {
                    label: "Last Month",
                    value: monthlyStats.lastMonth,
                    suffix: "reports",
                    width: (monthlyStats.lastMonth / maxMonthlyCount) * 100
                  },
                  {
                    label: "Resolution Rate",
                    value: monthlyStats.resolutionRate,
                    suffix: "%",
                    width: monthlyStats.resolutionRate
                  }
                ].map((item) => (
                  <div className="ct-stat-line" key={item.label}>

                    <div className="ct-stat-line-heading">
                      <span>{item.label}</span>

                      <strong>
                        {loading ? "—" : `${item.value} ${item.suffix}`}
                      </strong>
                    </div>

                    <div className="ct-progress-track">
                      <div
                        className="ct-progress-fill"
                        style={{
                          width: `${loading ? 0 : item.width}%`
                        }}
                      />
                    </div>

                  </div>
                ))}

              </div>

            </div>

          </section>

          {/* QUICK ACTION */}
          <section className="ct-bottom-action">

            <div>
              <h3>Have you noticed a civic issue?</h3>
              <p>
                Help improve your neighbourhood. Report it to CivicTrack.
              </p>
            </div>

            <Link
              to="/report-issue"
              className="ct-bottom-button"
            >
              <Plus size={18} />
              New Report
            </Link>

          </section>

        </div>

      </main>

    </div>
  );
}

export default Dashboard;

