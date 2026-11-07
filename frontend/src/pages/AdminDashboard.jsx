
// import { useAuth } from "../context/AuthContext";

// function AdminDashboard() {
//   const { user, logout } = useAuth();

//   return (
//     <div className="dashboard">
//       <h1>Admin Dashboard</h1>

//       <h2>Welcome, {user?.name}!</h2>

//       <p>
//         Manage citizen complaints and
//         infrastructure reports here.
//       </p>

//       <button onClick={logout}>
//         Logout
//       </button>
//     </div>
//   );
// }

// export default AdminDashboard;
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  FileText,
  Map,
  LogOut,
  Search,
  Menu,
  X,
  Clock,
  CheckCircle,
  AlertCircle,
  RefreshCw,
  Eye,
  MapPin,
  Calendar,
  User,
  ShieldCheck,
  ChevronDown,
  ClipboardList
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import API from "../services/api";

const STATUSES = [
  "Pending",
  "Under Review",
  "In Progress",
  "Resolved",
  "Rejected"
];

const CATEGORIES = [
  "All Categories",
  "Pothole",
  "Garbage",
  "Streetlight",
  "Water Leakage",
  "Road Damage",
  "Drainage",
  "Other"
];

function AdminDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [complaints, setComplaints] = useState([]);
  const [clusters, setClusters] = useState([]);
const [selectedCluster, setSelectedCluster] = useState(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All Statuses");
  const [categoryFilter, setCategoryFilter] = useState("All Categories");
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [updatingId, setUpdatingId] = useState("");

 const fetchComplaints = async () => {
  try {
    setLoading(true);
    setError("");

    const [complaintsResponse, clustersResponse] = await Promise.all([
      API.get("/complaints/admin/all"),
      API.get("/complaints/clusters")
    ]);

    setComplaints(complaintsResponse.data.complaints || []);
    setClusters(clustersResponse.data.clusters || []);

  } catch (err) {
    console.error("Admin dashboard error:", err);

    setError(
      err.response?.data?.message ||
      "Unable to load complaints and issue clusters."
    );
  } finally {
    setLoading(false);
  }
};

  useEffect(() => {
    fetchComplaints();
  }, []);

  // const stats = useMemo(() => ({
  //   total: complaints.length,
  //   pending: complaints.filter(c => c.status === "Pending").length,
  //   progress: complaints.filter(c => c.status === "In Progress").length,
  //   resolved: complaints.filter(c => c.status === "Resolved").length,
  //   rejected: complaints.filter(c => c.status === "Rejected").length
  // }), [complaints]);

  // const filteredComplaints = useMemo(() => {
  //   return complaints.filter(complaint => {
  //     const citizenName = complaint.user?.name || "";
  //     const complaintId = complaint.complaintId || "";

  //     const searchText = [
  //       complaint.title,
  //       complaint.description,
  //       complaint.category,
  //       complaintId,
  //       citizenName
  //     ].join(" ").toLowerCase();

  //     const matchesSearch = searchText.includes(
  //       search.toLowerCase().trim()
  //     );

  //     const matchesStatus =
  //       statusFilter === "All Statuses" ||
  //       complaint.status === statusFilter;

  //     const matchesCategory =
  //       categoryFilter === "All Categories" ||
  //       complaint.category === categoryFilter;

  //     return matchesSearch && matchesStatus && matchesCategory;
  //   });
  // }, [complaints, search, statusFilter, categoryFilter]);
  // CREATE GROUPED CIVIC ISSUES FROM CLUSTER API
const groupedIssues = useMemo(() => {
  const complaintMap = new globalThis.Map(
    complaints.map(complaint => [
      String(complaint._id),
      complaint
    ])
  );

  const assignedIds = new Set();

  const grouped = clusters.map(cluster => {
    const clusterReports = (cluster.complaints || [])
      .map(report => {
        const reportId = String(
          report?._id || report
        );

        const fullReport =
          complaintMap.get(reportId) ||
          (typeof report === "object" ? report : null);

        if (fullReport?._id) {
          assignedIds.add(String(fullReport._id));
        }

        return fullReport;
      })
      .filter(Boolean);

    // Fallback: find reports linked through clusterId
    complaints.forEach(complaint => {
      if (
        String(complaint.clusterId?._id || complaint.clusterId) ===
          String(cluster._id) &&
        !assignedIds.has(String(complaint._id))
      ) {
        clusterReports.push(complaint);
        assignedIds.add(String(complaint._id));
      }
    });

    return {
      ...cluster,
      reports: clusterReports,
      reportCount: cluster.reportCount || clusterReports.length,
      uniqueCitizenCount:
        cluster.uniqueCitizenCount ??
        new Set(
          clusterReports.map(report =>
            String(report.user?._id || report.user)
          )
        ).size
    };
  });

  // Keep complaints that do not belong to any cluster visible.
  const ungrouped = complaints
    .filter(complaint => !assignedIds.has(String(complaint._id)))
    .map(complaint => ({
      _id: `individual-${complaint._id}`,
      title: complaint.title,
      category: complaint.category,
      reports: [complaint],
      reportCount: 1,
      uniqueCitizenCount: 1,
      location: complaint.location,
      individual: true
    }));

  return [...grouped, ...ungrouped];
}, [clusters, complaints]);

// DASHBOARD STATISTICS
const stats = useMemo(() => ({
  total: complaints.length,

  issues: groupedIssues.length,

  pending: complaints.filter(
    c => c.status === "Pending"
  ).length,

  progress: complaints.filter(
    c => c.status === "In Progress"
  ).length,

  resolved: complaints.filter(
    c => c.status === "Resolved"
  ).length,

  rejected: complaints.filter(
    c => c.status === "Rejected"
  ).length
}), [complaints, groupedIssues]);

// FILTER GROUPED ISSUES
const filteredComplaints = useMemo(() => {
  return groupedIssues.filter(issue => {
    const searchText = [
      issue.title,
      issue.category,
      ...(issue.reports || []).map(report => [
        report.title,
        report.description,
        report.complaintId,
        report.user?.name
      ].join(" "))
    ].join(" ").toLowerCase();

    const matchesSearch = searchText.includes(
      search.toLowerCase().trim()
    );

    const matchesCategory =
      categoryFilter === "All Categories" ||
      issue.category === categoryFilter;

    const matchesStatus =
      statusFilter === "All Statuses" ||
      issue.reports.some(
        report => report.status === statusFilter
      );

    return matchesSearch && matchesCategory && matchesStatus;
  });
}, [
  groupedIssues,
  search,
  statusFilter,
  categoryFilter
]);

  const handleStatusChange = async (complaintId, status) => {
    try {
      setUpdatingId(complaintId);

      const response = await API.patch(
        `/complaints/admin/${complaintId}/status`,
        { status }
      );

      const updatedComplaint = response.data.complaint;

      setComplaints(prev =>
        prev.map(complaint =>
          complaint.complaintId === complaintId
            ? updatedComplaint
            : complaint
        )
      );

      setSelectedComplaint(prev =>
        prev?.complaintId === complaintId
          ? updatedComplaint
          : prev
      );

    } catch (err) {
      console.error("Status update error:", err);

      window.alert(
        err.response?.data?.message ||
        "Unable to update complaint status."
      );
    } finally {
      setUpdatingId("");
    }
  };

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  const formatDate = (date) => {
    if (!date) return "N/A";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric"
    });
  };

  const getStatusClass = (status) => {
    return status?.toLowerCase().replace(/\s+/g, "-") || "pending";
  };

  return (
    <div className="ct-admin">

      {/* MOBILE OVERLAY */}
      {sidebarOpen && (
        <div
          className="ct-admin-overlay"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* SIDEBAR */}
      <aside className={`ct-admin-sidebar ${sidebarOpen ? "open" : ""}`}>

        <div className="ct-admin-brand">
          <div className="ct-admin-logo">
            <ShieldCheck size={25} />
          </div>

          <div>
            <h2>CivicTrack</h2>
            <span>Administration</span>
          </div>

          <button
            className="ct-admin-mobile-close"
            onClick={() => setSidebarOpen(false)}
          >
            <X size={20} />
          </button>
        </div>

        <div className="ct-admin-section-label">
          MANAGEMENT
        </div>

        <nav className="ct-admin-nav">

          <button className="active">
            <LayoutDashboard size={19} />
            Dashboard
          </button>

          {/* <button className="active">
             <LayoutDashboard size={19} />
              Overview
          </button> */}

          {/* <button
            onClick={() => {
              navigate("/map");
              setSidebarOpen(false);
            }}
          >
            <Map size={19} />
            Issue Map
          </button> */}
          <button
  onClick={() => {
    navigate("/admin/live-monitoring");
    setSidebarOpen(false);
  }}
>
  <Map size={19} />
  Live Monitoring
</button>

        </nav>

        <div className="ct-admin-sidebar-bottom">

          <div className="ct-admin-profile">
            <div className="ct-admin-avatar">
              {(user?.name || "A").charAt(0).toUpperCase()}
            </div>

            <div className="ct-admin-profile-info">
              <strong>{user?.name || "Administrator"}</strong>
              <span>Administrator</span>
            </div>
          </div>

          <button
            className="ct-admin-logout"
            onClick={handleLogout}
          >
            <LogOut size={18} />
            Logout
          </button>

        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="ct-admin-main">

        {/* TOPBAR */}
        <header className="ct-admin-topbar">

          <button
            className="ct-admin-menu"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu size={22} />
          </button>

          <div className="ct-admin-breadcrumb">
            <span>Workspace</span>
            <span>/</span>
            <strong>Admin Dashboard</strong>
          </div>

          <div className="ct-admin-top-user">
            <div className="ct-admin-top-avatar">
              {(user?.name || "A").charAt(0).toUpperCase()}
            </div>

            <div>
              <strong>{user?.name || "Admin"}</strong>
              <span>Administrator</span>
            </div>
          </div>

        </header>

        <div className="ct-admin-content">

          {/* PAGE HEADING */}
          <section className="ct-admin-heading">

            <div>
              <span className="ct-admin-eyebrow">
                ADMINISTRATION PANEL
              </span>

             <h1>Live Monitoring</h1>

<p>
  Monitor reported civic issues geographically and inspect their
  locations, categories and current status.
</p>
            </div>

            <button
              className="ct-admin-refresh"
              onClick={fetchComplaints}
              disabled={loading}
            >
              <RefreshCw
                size={17}
                className={loading ? "ct-admin-spinning" : ""}
              />
              Refresh
            </button>

          </section>

          {/* STATISTICS */}
       <div className="ct-admin-stats-grid">

  {/* Total Complaints */}
  <div className="ct-admin-stat">
    <div className="ct-admin-stat-icon blue">
      <ClipboardList size={23} />
    </div>
    <div>
      <span>Total Complaints</span>
      <h2>{stats.total}</h2>
      <small>All citizen reports</small>
    </div>
  </div>

  {/* Unique Civic Issues */}
  <div className="ct-admin-stat">
    <div className="ct-admin-stat-icon blue">
      <MapPin size={23} />
    </div>
    <div>
      <span>Unique Civic Issues</span>
      <h2>{stats.issues}</h2>
      <small>Grouped physical issues</small>
    </div>
  </div>

  {/* Pending */}
  <div className="ct-admin-stat">
    <div className="ct-admin-stat-icon orange">
      <Clock size={23} />
    </div>
    <div>
      <span>Pending</span>
      <h2>{stats.pending}</h2>
      <small>Awaiting review</small>
    </div>
  </div>

  {/* In Progress */}
  <div className="ct-admin-stat">
    <div className="ct-admin-stat-icon purple">
      <AlertCircle size={23} />
    </div>
    <div>
      <span>In Progress</span>
      <h2>{stats.progress}</h2>
      <small>Currently being handled</small>
    </div>
  </div>

  {/* Resolved */}
  <div className="ct-admin-stat">
    <div className="ct-admin-stat-icon green">
      <CheckCircle size={23} />
    </div>
    <div>
      <span>Resolved</span>
      <h2>{stats.resolved}</h2>
      <small>Successfully completed</small>
    </div>
  </div>

</div>

          {/* COMPLAINT MANAGEMENT */}
          <section className="ct-admin-panel">

            <div className="ct-admin-panel-heading">

              <div>
                <h2>Complaint Management</h2>
                <p>Review and manage complaints submitted by citizens.</p>
              </div>

              <span className="ct-admin-total">
                {filteredComplaints.length} Reports
              </span>

            </div>

            {/* SEARCH AND FILTERS */}
            <div className="ct-admin-filters">

              <div className="ct-admin-search">
                <Search size={18} />

                <input
                  type="text"
                  placeholder="Search ID, title or citizen..."
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                />
              </div>

              <select
                value={statusFilter}
                onChange={e => setStatusFilter(e.target.value)}
              >
                <option>All Statuses</option>
                {STATUSES.map(status => (
                  <option key={status}>{status}</option>
                ))}
              </select>

              <select
                value={categoryFilter}
                onChange={e => setCategoryFilter(e.target.value)}
              >
                {CATEGORIES.map(category => (
                  <option key={category}>{category}</option>
                ))}
              </select>

            </div>

            {/* ERROR */}
            {error && (
              <div className="ct-admin-error">
                <AlertCircle size={19} />
                {error}
                <button onClick={fetchComplaints}>Retry</button>
              </div>
            )}

            {/* TABLE */}
            <div className="ct-admin-table-wrapper">

              <table className="ct-admin-table">

                {/* <thead>
                  <tr>
                    <th>COMPLAINT</th>
                    <th>CITIZEN</th>
                    <th>CATEGORY</th>
                    <th>DATE</th>
                    <th>STATUS</th>
                    <th>ACTION</th>
                  </tr>
                </thead> */}
                <thead>
  <tr>
    <th>CIVIC ISSUE</th>
    <th>CATEGORY</th>
    <th>REPORTS</th>
    <th>CITIZENS</th>
    <th>DATE REPORTED</th>
    <th>ACTION</th>
  </tr>
</thead>


<tbody>
  {loading ? (
    <tr>
      <td colSpan="6" className="ct-admin-message">
        <RefreshCw size={22} className="ct-admin-spinning" />
        <span>Loading civic issues...</span>
      </td>
    </tr>
  ) : filteredComplaints.length === 0 ? (
    <tr>
      <td colSpan="6" className="ct-admin-message">
        <FileText size={25} />
        <span>No civic issues found.</span>
      </td>
    </tr>
  ) : (
    filteredComplaints.map(issue => {
      const latestDate = issue.reports.reduce(
        (latest, report) =>
          !latest || new Date(report.createdAt) > new Date(latest)
            ? report.createdAt
            : latest,
        null
      );

      return (
        <tr key={issue._id}>
          <td>
            <div className="ct-admin-complaint-cell">
              <strong>{issue.title}</strong>
              <span>
                {issue.individual
                  ? "Individual report"
                  : `Grouped issue · ${issue._id}`}
              </span>
            </div>
          </td>

          <td>
            <span className="ct-admin-category">
              {issue.category}
            </span>
          </td>

          <td>
            <strong>{issue.reportCount}</strong>
          </td>

          <td>{issue.uniqueCitizenCount}</td>

          <td>{formatDate(latestDate)}</td>

          <td>
            <button
              className="ct-admin-view-button"
              onClick={() => setSelectedCluster(issue)}
            >
              <Eye size={16} />
              View Reports
            </button>
          </td>
        </tr>
      );
    })
  )}
</tbody>


              </table>

            </div>

            <div className="ct-admin-table-footer">
  Showing {filteredComplaints.length} of {groupedIssues.length} civic issues
  ({complaints.length} individual citizen reports)
</div>

          </section>

          {/* SECONDARY SUMMARY */}
          <section className="ct-admin-bottom-grid">

            <div className="ct-admin-bottom-card">
              <div className="ct-admin-bottom-icon">
                <AlertCircle size={21} />
              </div>

              <div>
                <span>Rejected Complaints</span>
                <h2>{stats.rejected}</h2>
              </div>
            </div>

            <div className="ct-admin-bottom-card">
              <div className="ct-admin-bottom-icon">
                <CheckCircle size={21} />
              </div>

              <div>
                <span>Resolution Rate</span>
                <h2>
                  {stats.total
                    ? `${Math.round((stats.resolved / stats.total) * 100)}%`
                    : "0%"}
                </h2>
              </div>
            </div>

          </section>

        </div>
      </main>

      {/* COMPLAINT DETAILS MODAL */}
      {selectedComplaint && (
        <div
          className="ct-admin-modal-overlay"
          onClick={() => setSelectedComplaint(null)}
        >
          <div
            className="ct-admin-modal"
            onClick={e => e.stopPropagation()}
          >

            <div className="ct-admin-modal-heading">
              <div>
                <span>COMPLAINT DETAILS</span>
                <h2>{selectedComplaint.title}</h2>
                <small>{selectedComplaint.complaintId}</small>
              </div>

              <button onClick={() => setSelectedComplaint(null)}>
                <X size={21} />
              </button>
            </div>

            <div className="ct-admin-modal-body">

              <div className="ct-admin-detail-row">
                <span><User size={17} /> Citizen</span>
                <strong>{selectedComplaint.user?.name || "Unknown"}</strong>
              </div>

              <div className="ct-admin-detail-row">
                <span>Email</span>
                <strong>{selectedComplaint.user?.email || "Not available"}</strong>
              </div>

              <div className="ct-admin-detail-row">
                <span>Category</span>
                <strong>{selectedComplaint.category}</strong>
              </div>

              <div className="ct-admin-detail-row">
                <span><Calendar size={17} /> Submitted</span>
                <strong>{formatDate(selectedComplaint.createdAt)}</strong>
              </div>

              <div className="ct-admin-description">
                <h3>Description</h3>
                <p>{selectedComplaint.description}</p>
              </div>

              {selectedComplaint.images?.length > 0 && (
                <div className="ct-admin-images">
                  <h3>Uploaded Photographs</h3>

                  <div>
                    {selectedComplaint.images.map((image, index) => (
                      <a
                        href={image.url}
                        target="_blank"
                        rel="noreferrer"
                        key={image.publicId || index}
                      >
                        <img
                          src={image.url}
                          alt={`Complaint ${index + 1}`}
                        />
                      </a>
                    ))}
                  </div>
                </div>
              )}

              {selectedComplaint.location?.coordinates?.length === 2 && (
                <div className="ct-admin-location">
                  <h3><MapPin size={17} /> GPS Location</h3>

                  <p>
                    Latitude: {selectedComplaint.location.coordinates[1]}
                  </p>

                  <p>
                    Longitude: {selectedComplaint.location.coordinates[0]}
                  </p>

                  <a
                    href={`https://www.google.com/maps?q=${selectedComplaint.location.coordinates[1]},${selectedComplaint.location.coordinates[0]}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Open in Google Maps
                  </a>
                </div>
              )}

              <div className="ct-admin-modal-status">
                <label>Update Complaint Status</label>

                <select
                  className={`ct-admin-status-select ${getStatusClass(selectedComplaint.status)}`}
                  value={selectedComplaint.status}
                  disabled={updatingId === selectedComplaint.complaintId}
                  onChange={e =>
                    handleStatusChange(
                      selectedComplaint.complaintId,
                      e.target.value
                    )
                  }
                >
                  {STATUSES.map(status => (
                    <option key={status}>{status}</option>
                  ))}
                </select>
              </div>

            </div>

            <div className="ct-admin-modal-footer">
              <button onClick={() => setSelectedComplaint(null)}>
                Close
              </button>
            </div>

          </div>
        </div>
      )}
       
{/* GROUPED CIVIC ISSUE DETAILS MODAL */}
{selectedCluster && (
  <div
    className="ct-admin-modal-overlay"
    onClick={() => setSelectedCluster(null)}
  >
    <div
      className="ct-admin-modal"
      onClick={e => e.stopPropagation()}
    >
      <div className="ct-admin-modal-heading">
        <div>
          <span>CIVIC ISSUE DETAILS</span>
          <h2>{selectedCluster.title}</h2>
          <small>{selectedCluster.category}</small>
        </div>

        <button onClick={() => setSelectedCluster(null)}>
          <X size={21} />
        </button>
      </div>

      <div className="ct-admin-modal-body">

        <div className="ct-admin-detail-row">
          <span>Total Reports</span>
          <strong>{selectedCluster.reportCount}</strong>
        </div>

        <div className="ct-admin-detail-row">
          <span>Unique Citizens</span>
          <strong>{selectedCluster.uniqueCitizenCount}</strong>
        </div>

        <div className="ct-admin-detail-row">
          <span>Category</span>
          <strong>{selectedCluster.category}</strong>
        </div>

        <div className="ct-admin-description">
          <h3>Individual Citizen Reports</h3>

          {selectedCluster.reports.map(report => (
            <div
              key={report._id}
              className="ct-admin-group-report"
            >
              <div>
                <strong>{report.title}</strong>
                <span>{report.complaintId}</span>
                <span>
                  Citizen: {report.user?.name || "Unknown"}
                </span>
                <span>
                  Submitted: {formatDate(report.createdAt)}
                </span>
              </div>

              <select
                className={`ct-admin-status-select ${getStatusClass(report.status)}`}
                value={report.status}
                disabled={updatingId === report.complaintId}
                onChange={e =>
                  handleStatusChange(
                    report.complaintId,
                    e.target.value
                  )
                }
              >
                {STATUSES.map(status => (
                  <option key={status}>{status}</option>
                ))}
              </select>

              <button
                className="ct-admin-view-button"
                onClick={() => {
                  setSelectedCluster(null);
                  setSelectedComplaint(report);
                }}
              >
                <Eye size={15} />
                Details
              </button>
            </div>
          ))}
        </div>

      </div>

      <div className="ct-admin-modal-footer">
        <button onClick={() => setSelectedCluster(null)}>
          Close
        </button>
      </div>
    </div>
  </div>
)}

    </div>
  );
}

export default AdminDashboard;