
// import { useEffect, useState } from "react";
// import API from "../services/api";
// import { Link } from "react-router-dom";

// function MyReports() {
//   const [complaints, setComplaints] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     const fetchReports = async () => {
//       try {
//         const response = await API.get("/complaints/my");

//         setComplaints(response.data.complaints);

//       } catch (err) {
//         setError(
//           err.response?.data?.message ||
//           "Unable to load reports."
//         );
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchReports();
//   }, []);

//   if (loading) {
//     return <p className="page-message">Loading reports...</p>;
//   }

//   return (
//     <div className="reports-page">

//       <div className="reports-header">
//         <div>
//           <h1>My Reports</h1>
//           <p>Track the progress of your complaints.</p>
//         </div>

//         <Link to="/report-issue" className="report-link">
//           + Report New Issue
//         </Link>
//       </div>

//       {error && <div className="error">{error}</div>}

//       {!error && complaints.length === 0 && (
//         <div className="empty-state">
//           <h2>No complaints yet</h2>
//           <p>You haven't submitted any reports.</p>
//           <Link to="/report-issue">
//             Report Your First Issue
//           </Link>
//         </div>
//       )}

//       <div className="reports-grid">

//         {complaints.map((complaint) => (

//           <div className="complaint-card" key={complaint._id}>

//             {complaint.images?.[0]?.url && (
//               <img
//                 src={complaint.images[0].url}
//                 alt={complaint.title}
//                 className="complaint-image"
//               />
//             )}

//             <div className="complaint-content">

//               <span className="category">
//                 {complaint.category}
//               </span>

//               <h2>{complaint.title}</h2>

//               <p>{complaint.description}</p>

//               <p className="complaint-id">
//                 ID: {complaint.complaintId}
//               </p>

//               <span
//                 className={`status status-${complaint.status
//                   .toLowerCase()
//                   .replaceAll(" ", "-")}`}
//               >
//                 {complaint.status}
//               </span>

//               <p className="date">
//                 Submitted:{" "}
//                 {new Date(
//                   complaint.createdAt
//                 ).toLocaleDateString()}
//               </p>

//             </div>
//           </div>

//         ))}

//       </div>
//     </div>
//   );
// }

// export default MyReports;




import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  Leaf,
  LayoutDashboard,
  FileText,
   History,
  CheckCircle2,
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
  Filter,
  CalendarDays,
  Pencil,
  Trash2,
  Save
} from "lucide-react";

import API from "../services/api";
import { useAuth } from "../context/AuthContext";

const categories = [
  "Pothole",
  "Garbage",
  "Streetlight",
  "Water Leakage",
  "Road Damage",
  "Drainage",
  "Other"
];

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

const formatTimelineDate = (date) => {
  if (!date) return "Date unavailable";

  return new Date(date).toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });
};

function MyReports() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("All");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [expandedComplaintId, setExpandedComplaintId] = useState(null);
  // Edit modal states
  const [editingComplaint, setEditingComplaint] = useState(null);
  const [editForm, setEditForm] = useState({
    title: "",
    description: "",
    category: ""
  });
  const [saving, setSaving] = useState(false);

  // Delete state
  const [deletingId, setDeletingId] = useState(null);

  // Action messages
  const [actionError, setActionError] = useState("");
  const [actionSuccess, setActionSuccess] = useState("");

  // Fetch citizen complaints
  const fetchReports = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/complaints/my");

      setComplaints(response.data.complaints || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to load reports."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReports();
  }, []);

  // Statistics
  const stats = useMemo(() => ({
    total: complaints.length,

    pending: complaints.filter(
      (item) =>
        item.status === "Pending" ||
        item.status === "Under Review"
    ).length,

    inProgress: complaints.filter(
      (item) => item.status === "In Progress"
    ).length,

    resolved: complaints.filter(
      (item) => item.status === "Resolved"
    ).length
  }), [complaints]);

  // Search and status filtering
  const filteredComplaints = useMemo(() => {
    const query = search.trim().toLowerCase();

    return [...complaints]
      .sort(
        (a, b) =>
          new Date(b.createdAt) - new Date(a.createdAt)
      )
      .filter((complaint) => {
        const matchesSearch =
          !query ||
          [
            complaint.title,
            complaint.description,
            complaint.category,
            complaint.complaintId
          ]
            .filter(Boolean)
            .some((value) =>
              String(value).toLowerCase().includes(query)
            );

        const matchesStatus =
          selectedStatus === "All" ||
          complaint.status === selectedStatus;

        return matchesSearch && matchesStatus;
      });
  }, [complaints, search, selectedStatus]);

  // Logout
  const handleLogout = async () => {
    try {
      await logout();
      navigate("/login");
    } catch (err) {
      console.error("Logout error:", err);
    }
  };

  // Open edit modal
  const openEditModal = (complaint) => {
    setActionError("");
    setActionSuccess("");

    setEditingComplaint(complaint);

    setEditForm({
      title: complaint.title || "",
      description: complaint.description || "",
      category: complaint.category || "Other"
    });
  };

  // Close edit modal
  const closeEditModal = () => {
    if (saving) return;

    setEditingComplaint(null);

    setEditForm({
      title: "",
      description: "",
      category: ""
    });

    setActionError("");
  };

  // Handle edit form changes
  const handleEditChange = (e) => {
    const { name, value } = e.target;

    setEditForm((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  // Save edited complaint
  const handleSaveEdit = async (e) => {
    e.preventDefault();

    if (!editingComplaint) return;

    if (!editForm.title.trim() || !editForm.description.trim()) {
      setActionError("Title and description are required.");
      return;
    }

    if (editForm.title.trim().length > 100) {
      setActionError("Title cannot exceed 100 characters.");
      return;
    }

    if (editForm.description.trim().length > 1000) {
      setActionError("Description cannot exceed 1000 characters.");
      return;
    }

    try {
      setSaving(true);
      setActionError("");

      const response = await API.patch(
        `/complaints/${editingComplaint.complaintId}`,
        {
          title: editForm.title.trim(),
          description: editForm.description.trim(),
          category: editForm.category
        }
      );

      const updatedComplaint = response.data.complaint;

      setComplaints((previous) =>
        previous.map((complaint) =>
          complaint.complaintId === editingComplaint.complaintId
            ? updatedComplaint || {
                ...complaint,
                ...editForm
              }
            : complaint
        )
      );

      setEditingComplaint(null);
      setActionSuccess("Complaint updated successfully!");

    } catch (err) {
      setActionError(
        err.response?.data?.message ||
          "Unable to update complaint."
      );
    } finally {
      setSaving(false);
    }
  };

  // Delete complaint
  const handleDelete = async (complaint) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete complaint "${complaint.title}"?\n\nThis action cannot be undone.`
    );

    if (!confirmed) return;

    try {
      setDeletingId(complaint.complaintId);
      setActionError("");
      setActionSuccess("");

      await API.delete(
        `/complaints/${complaint.complaintId}`
      );

      setComplaints((previous) =>
        previous.filter(
          (item) =>
            item.complaintId !== complaint.complaintId
        )
      );

      setActionSuccess("Complaint deleted successfully!");

    } catch (err) {
      setActionError(
        err.response?.data?.message ||
          "Unable to delete complaint."
      );
    } finally {
      setDeletingId(null);
    }
  };

  const firstName = user?.name
    ? user.name.trim().split(" ")[0]
    : "Citizen";

  return (
    <div className="ct-dashboard ct-myreports">

      {/* MOBILE OVERLAY */}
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
            className="ct-nav-link"
            onClick={() => setSidebarOpen(false)}
          >
            <LayoutDashboard size={20} />
            <span>Dashboard</span>
          </Link>

          <Link
            to="/my-reports"
            className="ct-nav-link active"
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

      {/* MAIN CONTENT */}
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

        <div className="ct-content">

          {/* PAGE HEADING */}
          <section className="ct-myreports-heading">

            <div>
              <p className="ct-welcome-label">
                CITIZEN PORTAL
              </p>

              <h1>My Reports</h1>

              <p>
                Manage and track the progress of your reported issues.
              </p>
            </div>

            <Link
              to="/report-issue"
              className="ct-new-report-button"
            >
              <Plus size={18} />
              New Report
            </Link>

          </section>

          {/* ACTION MESSAGES */}
          {actionSuccess && (
            <div className="ct-action-success">
              <CircleCheck size={18} />
              <span>{actionSuccess}</span>
              <button
                onClick={() => setActionSuccess("")}
                aria-label="Dismiss message"
              >
                <X size={16} />
              </button>
            </div>
          )}

          {actionError && !editingComplaint && (
            <div className="ct-error">
              <AlertCircle size={18} />
              {actionError}
              <button
                onClick={() => setActionError("")}
                aria-label="Dismiss error"
              >
                <X size={16} />
              </button>
            </div>
          )}

          {/* STATISTICS */}
          <section className="ct-stats-grid ct-report-stats">

            <div className="ct-stat-card">
              <div className="ct-stat-icon total">
                <ClipboardList size={24} />
              </div>

              <div>
                <h2>{loading ? "—" : stats.total}</h2>
                <p>Total Reports</p>
              </div>
            </div>

            <div className="ct-stat-card">
              <div className="ct-stat-icon pending">
                <AlertCircle size={24} />
              </div>

              <div>
                <h2>{loading ? "—" : stats.pending}</h2>
                <p>Pending Approval</p>
              </div>
            </div>

            <div className="ct-stat-card">
              <div className="ct-stat-icon progress">
                <Clock3 size={24} />
              </div>

              <div>
                <h2>{loading ? "—" : stats.inProgress}</h2>
                <p>In Progress</p>
              </div>
            </div>

            <div className="ct-stat-card">
              <div className="ct-stat-icon resolved">
                <CircleCheck size={24} />
              </div>

              <div>
                <h2>{loading ? "—" : stats.resolved}</h2>
                <p>Completed</p>
              </div>
            </div>

          </section>

          {/* REPORTS SECTION */}
          <section className="ct-myreports-layout">

            <div className="ct-panel ct-all-reports">

              <div className="ct-panel-header ct-reports-title">

                <div>
                  <h2>
                    <FileText size={22} />
                    Your Reports
                  </h2>

                  <p>All issues you have reported</p>
                </div>

                <span className="ct-total-label">
                  {loading
                    ? "Loading..."
                    : `${filteredComplaints.length} reports`}
                </span>

              </div>

              {/* FILTERS */}
              <div className="ct-report-filters">

                <div className="ct-filter-label">
                  <Filter size={17} />
                  Filter by status
                </div>

                <select
                  value={selectedStatus}
                  onChange={(e) =>
                    setSelectedStatus(e.target.value)
                  }
                >
                  <option value="All">All Statuses</option>
                  <option value="Pending">Pending</option>
                  <option value="Under Review">Under Review</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Resolved">Resolved</option>
                  <option value="Rejected">Rejected</option>
                </select>

              </div>

              {error && (
                <div className="ct-error">
                  <AlertCircle size={18} />
                  {error}
                </div>
              )}

              {/* LOADING */}
              {loading && (
                <div className="ct-myreports-empty">
                  Loading your reports...
                </div>
              )}

              {/* EMPTY */}
              {!loading && !error && filteredComplaints.length === 0 && (
                <div className="ct-myreports-empty">

                  <div className="ct-empty-icon">
                    <FileText size={30} />
                  </div>

                  <h3>
                    {complaints.length === 0
                      ? "No reports yet"
                      : "No matching reports"}
                  </h3>

                  <p>
                    {complaints.length === 0
                      ? "Your submitted complaints will appear here."
                      : "Try changing your search or status filter."}
                  </p>

                  {complaints.length === 0 && (
                    <Link
                      to="/report-issue"
                      className="ct-empty-button"
                    >
                      <Plus size={17} />
                      Report Your First Issue
                    </Link>
                  )}

                </div>
              )}

              {/* REPORT CARDS */}
 
{/* REPORT CARDS */}
{!loading && !error && filteredComplaints.length > 0 && (
  <div className="ct-myreports-grid">

    {filteredComplaints.map((complaint) => {
      const statusClass =
        statusStyles[complaint.status] || "pending";

      const canManage = complaint.status === "Pending";

      const isExpanded =
        expandedComplaintId === complaint.complaintId;

      return (
        <article
          className={`ct-myreport-card ${isExpanded ? "expanded" : ""}`}
          key={complaint._id}
        >

          {/* COMPACT CARD HEADER - ALWAYS VISIBLE */}
          <button
            type="button"
            className="ct-myreport-card-top"
            onClick={() =>
              setExpandedComplaintId(
                isExpanded ? null : complaint.complaintId
              )
            }
            aria-expanded={isExpanded}
          >

            <div className="ct-myreport-thumbnail">
              {complaint.images?.[0]?.url ? (
                <img
                  src={complaint.images[0].url}
                  alt={complaint.title}
                />
              ) : (
                <div className="ct-myreport-no-image">
                  <FileText size={25} />
                </div>
              )}
            </div>

            <div className="ct-myreport-top-info">

              <span className="ct-myreport-category">
                {complaint.category}
              </span>

              <h3>{complaint.title}</h3>

              <span className="ct-myreport-id">
                ID: {complaint.complaintId}
              </span>

            </div>

            <div className="ct-myreport-top-right">

              <span className={`ct-status ${statusClass}`}>
                {complaint.status}
              </span>

              <span className="ct-expand-icon">
                {isExpanded ? (
                  <X size={19} />
                ) : (
                  <Plus size={19} />
                )}
              </span>

            </div>

          </button>

          {/* EXPANDED DETAILS */}
          {isExpanded && (
            <div className="ct-myreport-expanded">

              <div className="ct-myreport-description-section">
                <h4>Complaint Description</h4>
                <p>{complaint.description}</p>
              </div>

              {/* COMPLAINT STATUS TIMELINE */}
              <div className="ct-status-timeline">

                <div className="ct-timeline-heading">
                  <History size={18} />
                  <h4>Complaint History</h4>
                </div>

                {(() => {
                  const history =
                    complaint.statusHistory?.length > 0
                      ? complaint.statusHistory
                      : [{
                          status: complaint.status || "Pending",
                          message: "Current complaint status.",
                          updatedAt:
                            complaint.updatedAt || complaint.createdAt
                        }];

                  return (
                    <div className="ct-timeline-list">

                      {history.map((item, index) => (
                        <div
                          className="ct-timeline-item"
                          key={`${item.status}-${item.updatedAt || index}-${index}`}
                        >

                          <div className="ct-timeline-marker">
                            <CheckCircle2 size={17} />
                          </div>

                          <div className="ct-timeline-details">

                            <div className="ct-timeline-status-row">
                              <strong>{item.status}</strong>

                              {index === history.length - 1 && (
                                <span className="ct-timeline-current">
                                  Latest
                                </span>
                              )}
                            </div>

                            <p>
                              {item.message || "Complaint status updated."}
                            </p>

                            <span className="ct-timeline-date">
                              {formatTimelineDate(item.updatedAt)}
                            </span>

                            {item.updatedBy?.name && (
                              <span className="ct-timeline-user">
                                Updated by: {item.updatedBy.name}
                              </span>
                            )}

                          </div>

                        </div>
                      ))}

                    </div>
                  );
                })()}

              </div>

              {/* SUBMISSION DATE AND MAP */}
              <div className="ct-myreport-footer">

                <span>
                  <CalendarDays size={14} />
                  Submitted: {formatDate(complaint.createdAt)}
                </span>

                <Link
                  to="/map"
                  className="ct-myreport-map-link"
                >
                  View Map
                  <MapPin size={15} />
                </Link>

              </div>

              {/* EDIT AND DELETE */}
              {canManage ? (
                <div className="ct-complaint-actions">

                  <button
                    type="button"
                    className="ct-edit-button"
                    onClick={() => openEditModal(complaint)}
                  >
                    <Pencil size={16} />
                    Edit Report
                  </button>

                  <button
                    type="button"
                    className="ct-delete-button"
                    onClick={() => handleDelete(complaint)}
                    disabled={
                      deletingId === complaint.complaintId
                    }
                  >
                    <Trash2 size={16} />
                    {deletingId === complaint.complaintId
                      ? "Deleting..."
                      : "Delete"}
                  </button>

                </div>
              ) : (
                <div className="ct-locked-message">
                  <AlertCircle size={15} />
                  Editing and deletion are disabled after review begins.
                </div>
              )}

            </div>
          )}

        </article>
      );
    })}

  </div>
)}


            </div>

          </section>

        </div>
      </main>

      {/* EDIT MODAL */}
      {editingComplaint && (
        <div
          className="ct-edit-overlay"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) closeEditModal();
          }}
        >

          <div
            className="ct-edit-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ct-edit-title"
          >

            <div className="ct-edit-modal-header">

              <div>
                <span className="ct-welcome-label">
                  UPDATE COMPLAINT
                </span>

                <h2 id="ct-edit-title">Edit Your Report</h2>

                <p>
                  Complaint ID: {editingComplaint.complaintId}
                </p>
              </div>

              <button
                type="button"
                className="ct-modal-close"
                onClick={closeEditModal}
                disabled={saving}
                aria-label="Close edit form"
              >
                <X size={22} />
              </button>

            </div>

            <form onSubmit={handleSaveEdit}>

              {actionError && (
                <div className="ct-error">
                  <AlertCircle size={17} />
                  {actionError}
                </div>
              )}

              <div className="ct-edit-field">
                <label htmlFor="edit-title">Complaint Title</label>

                <input
                  id="edit-title"
                  type="text"
                  name="title"
                  maxLength={100}
                  value={editForm.title}
                  onChange={handleEditChange}
                  placeholder="Enter complaint title"
                  required
                />

                <small>{editForm.title.length}/100 characters</small>
              </div>

              <div className="ct-edit-field">
                <label htmlFor="edit-category">Category</label>

                <select
                  id="edit-category"
                  name="category"
                  value={editForm.category}
                  onChange={handleEditChange}
                  required
                >
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>

              <div className="ct-edit-field">
                <label htmlFor="edit-description">
                  Description
                </label>

                <textarea
                  id="edit-description"
                  name="description"
                  rows={5}
                  maxLength={1000}
                  value={editForm.description}
                  onChange={handleEditChange}
                  placeholder="Describe the issue..."
                  required
                />

                <small>
                  {editForm.description.length}/1000 characters
                </small>
              </div>

              <div className="ct-edit-note">
                <AlertCircle size={17} />
                Your existing photos and GPS location will remain unchanged.
              </div>

              <div className="ct-edit-modal-actions">

                <button
                  type="button"
                  className="ct-cancel-button"
                  onClick={closeEditModal}
                  disabled={saving}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="ct-save-button"
                  disabled={saving}
                >
                  <Save size={17} />
                  {saving ? "Saving..." : "Save Changes"}
                </button>

              </div>

            </form>

          </div>

        </div>
      )}

    </div>
  );
}

export default MyReports;
