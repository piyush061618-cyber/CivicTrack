// // import { useEffect, useMemo, useState } from "react";
// // import {
// //   MapContainer,
// //   TileLayer,
// //   CircleMarker,
// //   Popup,
// //   useMap
// // } from "react-leaflet";

// // import "leaflet/dist/leaflet.css";
// // import API from "../services/api";

// // const categories = [
// //   "All",
// //   "Pothole",
// //   "Garbage",
// //   "Streetlight",
// //   "Water Leakage",
// //   "Road Damage",
// //   "Drainage",
// //   "Other"
// // ];

// // const statuses = [
// //   "All",
// //   "Pending",
// //   "Under Review",
// //   "In Progress",
// //   "Resolved",
// //   "Rejected"
// // ];

// // const categoryColors = {
// //   Pothole: "#ef4444",
// //   Garbage: "#22c55e",
// //   Streetlight: "#eab308",
// //   "Water Leakage": "#3b82f6",
// //   "Road Damage": "#f97316",
// //   Drainage: "#8b5cf6",
// //   Other: "#64748b"
// // };

// // function MapBounds({ reports }) {
// //   const map = useMap();

// //   useEffect(() => {
// //     const points = reports
// //       .filter(
// //         (report) =>
// //           report.location?.coordinates?.length === 2
// //       )
// //       .map((report) => [
// //         report.location.coordinates[1],
// //         report.location.coordinates[0]
// //       ]);

// //     if (points.length === 1) {
// //       map.setView(points[0], 14);
// //     } else if (points.length > 1) {
// //       map.fitBounds(points, {
// //         padding: [40, 40],
// //         maxZoom: 14
// //       });
// //     }
// //   }, [map, reports]);

// //   return null;
// // }

// // function MapView() {
// //   const [reports, setReports] = useState([]);
// //   const [category, setCategory] = useState("All");
// //   const [status, setStatus] = useState("All");
// //   const [loading, setLoading] = useState(true);
// //   const [error, setError] = useState("");

// //   useEffect(() => {
// //     const fetchReports = async () => {
// //       try {
// //         const response = await API.get("/complaints/map");

// //         setReports(response.data.complaints || []);
// //       } catch (err) {
// //         setError(
// //           err.response?.data?.message ||
// //           "Unable to load complaint locations."
// //         );
// //       } finally {
// //         setLoading(false);
// //       }
// //     };

// //     fetchReports();
// //   }, []);

// //   const filteredReports = useMemo(() => {
// //     return reports.filter((report) => {
// //       const categoryMatch =
// //         category === "All" || report.category === category;

// //       const statusMatch =
// //         status === "All" || report.status === status;

// //       return categoryMatch && statusMatch;
// //     });
// //   }, [reports, category, status]);

// //   if (loading) {
// //     return <div className="map-message">Loading complaint map...</div>;
// //   }

// //   if (error) {
// //     return <div className="map-message error">{error}</div>;
// //   }

// //   return (
// //     <div className="map-page">
// //       <div className="map-header">
// //         <div>
// //           <h1>CivicTrack Issue Map</h1>
// //           <p>
// //             Explore infrastructure complaints reported by citizens.
// //           </p>
// //         </div>

// //         <div className="map-count">
// //           {filteredReports.length} Reports
// //         </div>
// //       </div>

// //       <div className="map-filters">
// //         <div>
// //           <label>Filter by category</label>

// //           <select
// //             value={category}
// //             onChange={(e) => setCategory(e.target.value)}
// //           >
// //             {categories.map((item) => (
// //               <option key={item} value={item}>
// //                 {item}
// //               </option>
// //             ))}
// //           </select>
// //         </div>

// //         <div>
// //           <label>Filter by status</label>

// //           <select
// //             value={status}
// //             onChange={(e) => setStatus(e.target.value)}
// //           >
// //             {statuses.map((item) => (
// //               <option key={item} value={item}>
// //                 {item}
// //               </option>
// //             ))}
// //           </select>
// //         </div>
// //       </div>

// //       <div className="map-legend">
// //         {Object.entries(categoryColors).map(([name, color]) => (
// //           <div key={name} className="legend-item">
// //             <span
// //               className="legend-dot"
// //               style={{ backgroundColor: color }}
// //             />
// //             {name}
// //           </div>
// //         ))}
// //       </div>

// //       <div className="map-container">
// //         <MapContainer
// //           center={[20.5937, 78.9629]}
// //           zoom={5}
// //           scrollWheelZoom={true}
// //           className="leaflet-map"
// //         >
// //           <TileLayer
// //             attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
// //             url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
// //           />

// //           <MapBounds reports={filteredReports} />

// //           {filteredReports.map((report) => {
// //             const coordinates =
// //               report.location?.coordinates;

// //             if (!coordinates || coordinates.length !== 2) {
// //               return null;
// //             }

// //             const latitude = coordinates[1];
// //             const longitude = coordinates[0];

// //             if (
// //               !Number.isFinite(latitude) ||
// //               !Number.isFinite(longitude)
// //             ) {
// //               return null;
// //             }

// //             const color =
// //               categoryColors[report.category] || "#64748b";

// //             return (
// //               <CircleMarker
// //                 key={report._id}
// //                 center={[latitude, longitude]}
// //                 radius={9}
// //                 pathOptions={{
// //                   color,
// //                   fillColor: color,
// //                   fillOpacity: 0.8,
// //                   weight: 2
// //                 }}
// //               >
// //                 <Popup>
// //                   <div className="map-popup">
// //                     <h3>{report.title}</h3>

// //                     <p>
// //                       <strong>ID:</strong> {report.complaintId}
// //                     </p>

// //                     <p>
// //                       <strong>Category:</strong> {report.category}
// //                     </p>

// //                     <p>
// //                       <strong>Status:</strong> {report.status}
// //                     </p>

// //                     <p>{report.description}</p>

// //                     {report.images?.length > 0 && (
// //                       <img
// //                         src={report.images[0].url}
// //                         alt="Complaint"
// //                         className="popup-image"
// //                       />
// //                     )}
// //                   </div>
// //                 </Popup>
// //               </CircleMarker>
// //             );
// //           })}
// //         </MapContainer>
// //       </div>

// //       {filteredReports.length === 0 && (
// //         <div className="empty-map">
// //           No complaints found for these filters.
// //         </div>
// //       )}
// //     </div>
// //   );
// // }

// // export default MapView;


// import { useEffect, useMemo, useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import L from "leaflet";
// import "leaflet.heat";
// import {
//   MapContainer,
//   TileLayer,
//   CircleMarker,
//   Popup,
//   useMap
// } from "react-leaflet";

// import {
//   Leaf,
//   LayoutDashboard,
//   FileText,
//   MapPin,
//   LogOut,
//   Plus,
//   Search,
//   Menu,
//   X,
//   Filter,
//   Map,
//   ClipboardList,
//   RefreshCw,
//   AlertCircle,
//   ShieldCheck
// } from "lucide-react";

// import "leaflet/dist/leaflet.css";

// import API from "../services/api";
// import { useAuth } from "../context/AuthContext";

// // Categories
// const categories = [
//   "All",
//   "Pothole",
//   "Garbage",
//   "Streetlight",
//   "Water Leakage",
//   "Road Damage",
//   "Drainage",
//   "Other"
// ];

// // Complaint statuses
// const statuses = [
//   "All",
//   "Pending",
//   "Under Review",
//   "In Progress",
//   "Resolved",
//   "Rejected"
// ];

// // Marker colors
// const categoryColors = {
//   Pothole: "#e76f61",
//   Garbage: "#45a779",
//   Streetlight: "#dca83f",
//   "Water Leakage": "#4b9bd4",
//   "Road Damage": "#e58b4c",
//   Drainage: "#9274c8",
//   Other: "#82918a"
// };
// const reportVolumeColors = {
//   Low: "#eab308",
//   Medium: "#f97316",
//   High: "#ef4444"
// };

// const getReportVolumeLevel = (count) => {
//   if (count >= 6) return "High";
//   if (count >= 3) return "Medium";
//   return "Low";
// };
// // Status CSS classes
// const statusClass = {
//   Pending: "pending",
//   "Under Review": "review",
//   "In Progress": "progress",
//   Resolved: "resolved",
//   Rejected: "rejected"
// };

// // Automatically adjust map to complaint locations
// function MapBounds({ reports }) {
//   const map = useMap();

//   useEffect(() => {
//     const points = reports
//       .filter(
//         report =>
//           report.location?.coordinates?.length === 2
//       )
//       .map(report => [
//         report.location.coordinates[1],
//         report.location.coordinates[0]
//       ])
//       .filter(([lat, lng]) =>
//         Number.isFinite(lat) &&
//         Number.isFinite(lng) &&
//         lat >= -90 &&
//         lat <= 90 &&
//         lng >= -180 &&
//         lng <= 180
//       );

//     if (points.length === 1) {
//       map.setView(points[0], 14);
//     } else if (points.length > 1) {
//       map.fitBounds(points, {
//         padding: [45, 45],
//         maxZoom: 14
//       });
//     }
//   }, [map, reports]);

//   return null;
// }
// function HeatmapLayer({ reports, enabled }) {
//   const map = useMap();

//   useEffect(() => {
//     let heatLayer = null;
//     let cancelled = false;

//     const createHeatmap = () => {
//       if (!enabled) {
//         return;
//       }

//       console.log("Heatmap enabled");
//       console.log("Clusters received:", reports);

//       if (!reports || reports.length === 0) {
//         console.warn("No clusters available for heatmap.");
//         return;
//       }

//       if (typeof L.heatLayer !== "function") {
//         console.error(
//           "Leaflet heat plugin is not loaded. Check leaflet.heat installation."
//         );
//         return;
//       }

//       const heatPoints = reports
//         .filter(cluster =>
//           cluster.location?.coordinates?.length === 2
//         )
//         .map(cluster => {
//           const [longitude, latitude] =
//             cluster.location.coordinates;

//           const reportCount = cluster.reportCount || 1;

//           // Stronger heat for clusters with more reports.
//           const intensity = Math.min(
//             reportCount / 6,
//             1
//           );

//           return [
//             latitude,
//             longitude,
//             Math.max(intensity, 0.25)
//           ];
//         })
//         .filter(([lat, lng]) =>
//           Number.isFinite(lat) &&
//           Number.isFinite(lng) &&
//           lat >= -90 &&
//           lat <= 90 &&
//           lng >= -180 &&
//           lng <= 180
//         );

//       console.log("Heatmap points:", heatPoints);

//       if (heatPoints.length === 0) {
//         console.warn("No valid GPS coordinates for heatmap.");
//         return;
//       }

//       heatLayer = L.heatLayer(heatPoints, {
//         radius: 35,
//         blur: 25,
//         maxZoom: 17,
//         max: 1,
//         minOpacity: 0.45,
//         gradient: {
//           0.2: "#ffff00",
//           0.4: "#ffb000",
//           0.6: "#ff7800",
//           0.8: "#ff3300",
//           1.0: "#d00000"
//         }
//       });

//       heatLayer.addTo(map);

//       console.log("Heatmap successfully added to map.");
//     };

//     createHeatmap();

//     return () => {
//       cancelled = true;

//       if (heatLayer && map.hasLayer(heatLayer)) {
//         map.removeLayer(heatLayer);
//       }
//     };
//   }, [map, reports, enabled]);

//   return null;
// }
// function MapView() {
//   const { user, logout } = useAuth();
//   const navigate = useNavigate();

//   // Role detection
//   const isAdmin = user?.role === "admin";

//   const firstName = user?.name
//     ? user.name.trim().split(" ")[0]
//     : isAdmin
//       ? "Admin"
//       : "Citizen";

//   // State
//   const [reports, setReports] = useState([]);
//   const [clusters, setClusters] = useState([]);
//   const [category, setCategory] = useState("All");
//   const [status, setStatus] = useState("All");
//   const [search, setSearch] = useState("");

//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   const [sidebarOpen, setSidebarOpen] = useState(false);
//   const [adminMapMode, setAdminMapMode] = useState("heatmap");
//   // Fetch public complaints
//   // const fetchReports = async () => {
//   //   try {
//   //     setLoading(true);
//   //     setError("");

//   //     const response = await API.get("/complaints/map");

//   //     setReports(response.data.complaints || []);
//   //   } catch (err) {
//   //     console.error("Map reports error:", err);

//   //     setError(
//   //       err.response?.data?.message ||
//   //       "Unable to load complaint locations."
//   //     );
//   //   } finally {
//   //     setLoading(false);
//   //   }
//   // };
//   const fetchReports = async () => {
//   try {
//     setLoading(true);
//     setError("");

//     // Keep individual complaints for the citizen map
//     // and for the admin report summary.
//     const reportsResponse = await API.get("/complaints/map");

//     setReports(reportsResponse.data.complaints || []);

//     // Admin map uses grouped complaint clusters.
//     if (isAdmin) {
//       const clustersResponse = await API.get("/complaints/clusters");

//       setClusters(clustersResponse.data.clusters || []);
//     } else {
//       setClusters([]);
//     }

//   } catch (err) {
//     console.error("Map data error:", err);

//     setError(
//       err.response?.data?.message ||
//       "Unable to load complaint locations."
//     );
//   } finally {
//     setLoading(false);
//   }
// };

//   useEffect(() => {
//   fetchReports();
// }, [isAdmin]);

//   // Search and filtering
//   const filteredReports = useMemo(() => {
//     const query = search.trim().toLowerCase();

//     return reports.filter(report => {
//       const categoryMatch =
//         category === "All" ||
//         report.category === category;

//       const statusMatch =
//         status === "All" ||
//         report.status === status;

//       const searchMatch =
//         !query ||
//         [
//           report.title,
//           report.description,
//           report.category,
//           report.complaintId
//         ]
//           .filter(Boolean)
//           .some(value =>
//             String(value).toLowerCase().includes(query)
//           );

//       return categoryMatch && statusMatch && searchMatch;
//     });
//   }, [reports, category, status, search]);


//   const filteredClusters = useMemo(() => {
//   const query = search.trim().toLowerCase();

//   return clusters.filter(cluster => {
//     const categoryMatch =
//       category === "All" ||
//       cluster.category === category;

//     const clusterComplaints = cluster.complaints || [];

//     const statusMatch =
//       status === "All" ||
//       clusterComplaints.some(
//         complaint => complaint.status === status
//       );

//     const searchMatch =
//       !query ||
//       [
//         cluster.title,
//         cluster.category,
//         ...clusterComplaints.map(c => c.title),
//         ...clusterComplaints.map(c => c.description),
//         ...clusterComplaints.map(c => c.complaintId)
//       ]
//         .filter(Boolean)
//         .some(value =>
//           String(value).toLowerCase().includes(query)
//         );

//     return categoryMatch && statusMatch && searchMatch;
//   });
// }, [clusters, category, status, search]);


// const mapItems = isAdmin
//   ? filteredClusters
//   : filteredReports;

//   // Count valid GPS locations
//   // const validLocationCount = useMemo(() => {
//   //   return filteredReports.filter(report => {
//   //     const coordinates = report.location?.coordinates;

//   //     if (!coordinates || coordinates.length !== 2) {
//   //       return false;
//   //     }

//   //     const [lng, lat] = coordinates;

//   //     return (
//   //       Number.isFinite(lat) &&
//   //       Number.isFinite(lng) &&
//   //       lat >= -90 &&
//   //       lat <= 90 &&
//   //       lng >= -180 &&
//   //       lng <= 180
//   //     );
//   //   }).length;
//   // }, [filteredReports]);

//   const validLocationCount = useMemo(() => {
//   return mapItems.filter(item => {
//     const coordinates = item.location?.coordinates;

//     if (!coordinates || coordinates.length !== 2) {
//       return false;
//     }

//     const [lng, lat] = coordinates;

//     return (
//       Number.isFinite(lat) &&
//       Number.isFinite(lng) &&
//       lat >= -90 &&
//       lat <= 90 &&
//       lng >= -180 &&
//       lng <= 180
//     );
//   }).length;
// }, [mapItems]);

//   // Logout
//   const handleLogout = async () => {
//     try {
//       await logout();
//       navigate("/login");
//     } catch (err) {
//       console.error("Logout error:", err);
//     }
//   };

//   // Close sidebar after navigation
//   const closeSidebar = () => {
//     setSidebarOpen(false);
//   };

//   return (
//     <div
//       className={
//         isAdmin
//           ? "ct-admin ct-admin-map-page"
//           : "ct-dashboard ct-map-page"
//       }
//     >

//       {/* MOBILE SIDEBAR OVERLAY */}
//       {sidebarOpen && (
//         <button
//           className={
//             isAdmin
//               ? "ct-admin-overlay"
//               : "ct-sidebar-overlay"
//           }
//           onClick={closeSidebar}
//           aria-label="Close navigation"
//         />
//       )}

//       {/* ================================= */}
//       {/* ADMIN SIDEBAR */}
//       {/* ================================= */}

//       {isAdmin ? (
//         <aside
//           className={`ct-admin-sidebar ${
//             sidebarOpen ? "open" : ""
//           }`}
//         >

//           <div className="ct-admin-brand">

//             <div className="ct-admin-logo">
//               <ShieldCheck size={25} />
//             </div>

//             <div>
//               <h2>CivicTrack</h2>
//               <span>Administration</span>
//             </div>

//             <button
//               className="ct-admin-mobile-close"
//               onClick={closeSidebar}
//               aria-label="Close sidebar"
//             >
//               <X size={20} />
//             </button>

//           </div>

//           <div className="ct-admin-section-label">
//             MANAGEMENT
//           </div>

//           {/* <nav className="ct-admin-nav">

//             <button
//               onClick={() => {
//                 navigate("/admin");
//                 closeSidebar();
//               }}
//             >
//               <LayoutDashboard size={19} />
//               Dashboard
//             </button>

//             <button className="active">
//               <Map size={19} />
//               Issue Map
//             </button>

//           </nav> */}
//           <nav className="ct-admin-nav">

//   <button
//     onClick={() => {
//       navigate("/admin");
//       closeSidebar();
//     }}
//   >
//     <LayoutDashboard size={19} />
//     Overview
//   </button>

//   <button className="active">
//     <Map size={19} />
//     Live Monitoring
//   </button>

// </nav>

//           <div className="ct-admin-sidebar-bottom">

//             <div className="ct-admin-profile">

//               <div className="ct-admin-avatar">
//                 {firstName.charAt(0).toUpperCase()}
//               </div>

//               <div className="ct-admin-profile-info">
//                 <strong>
//                   {user?.name || "Administrator"}
//                 </strong>
//                 <span>Administrator</span>
//               </div>

//             </div>

//             <button
//               className="ct-admin-logout"
//               onClick={handleLogout}
//             >
//               <LogOut size={18} />
//               Logout
//             </button>

//           </div>

//         </aside>
//       ) : (

//         /* ================================= */
//         /* CITIZEN SIDEBAR */
//         /* ================================= */

//         <aside
//           className={`ct-sidebar ${
//             sidebarOpen ? "open" : ""
//           }`}
//         >

//           <div className="ct-brand">

//             <div className="ct-brand-icon">
//               <Leaf size={25} />
//             </div>

//             <span>CivicTrack</span>

//             <button
//               className="ct-mobile-close"
//               onClick={closeSidebar}
//               aria-label="Close sidebar"
//             >
//               <X size={21} />
//             </button>

//           </div>

//           <Link
//             to="/report-issue"
//             className="ct-report-button"
//             onClick={closeSidebar}
//           >
//             <Plus size={19} />
//             <span>Report an Issue</span>
//           </Link>

//           <nav className="ct-navigation">

//             <Link
//               to="/dashboard"
//               className="ct-nav-link"
//               onClick={closeSidebar}
//             >
//               <LayoutDashboard size={20} />
//               <span>Dashboard</span>
//             </Link>

//             <Link
//               to="/my-reports"
//               className="ct-nav-link"
//               onClick={closeSidebar}
//             >
//               <FileText size={20} />
//               <span>My Reports</span>
//             </Link>

//             <Link
//               to="/map"
//               className="ct-nav-link active"
//               onClick={closeSidebar}
//             >
//               <MapPin size={20} />
//               <span>Issue Map</span>
//             </Link>

//           </nav>

//           <div className="ct-sidebar-bottom">

//             <div className="ct-sidebar-message">

//               <div className="ct-city-icon">
//                 <Leaf size={35} />
//               </div>

//               <h4>Together for a Better City</h4>
//               <span></span>

//             </div>

//             <button
//               type="button"
//               className="ct-nav-link ct-logout"
//               onClick={handleLogout}
//             >
//               <LogOut size={20} />
//               <span>Log Out</span>
//             </button>

//           </div>

//         </aside>
//       )}

//       {/* ================================= */}
//       {/* MAIN CONTENT */}
//       {/* ================================= */}

//       <main
//         className={
//           isAdmin
//             ? "ct-admin-main"
//             : "ct-main"
//         }
//       >

//         {/* TOPBAR */}
//         {isAdmin ? (

//           <header className="ct-admin-topbar">

//             <button
//               className="ct-admin-menu"
//               onClick={() => setSidebarOpen(true)}
//             >
//               <Menu size={22} />
//             </button>

//             <div className="ct-admin-breadcrumb">
//               <span>Workspace</span>
//               <span>/</span>
//               <strong>Issue Map</strong>
//             </div>

//             <div className="ct-admin-top-user">

//               <div className="ct-admin-top-avatar">
//                 {firstName.charAt(0).toUpperCase()}
//               </div>

//               <div>
//                 <strong>{user?.name || "Admin"}</strong>
//                 <span>Administrator</span>
//               </div>

//             </div>

//           </header>

//         ) : (

//           <header className="ct-topbar">

//             <button
//               className="ct-menu-button"
//               onClick={() => setSidebarOpen(true)}
//             >
//               <Menu size={23} />
//             </button>

//             <div className="ct-search">

//               <Search size={19} />

//               <input
//                 type="text"
//                 placeholder="Search issues..."
//                 value={search}
//                 onChange={e => setSearch(e.target.value)}
//               />

//               {search && (
//                 <button
//                   onClick={() => setSearch("")}
//                   aria-label="Clear search"
//                 >
//                   <X size={17} />
//                 </button>
//               )}

//             </div>

//             <div className="ct-user-area">

//               <div className="ct-avatar">
//                 {firstName.charAt(0).toUpperCase()}
//               </div>

//               <div className="ct-user-info">
//                 <strong>{user?.name || "Citizen"}</strong>
//                 <span>Citizen</span>
//               </div>

//             </div>

//           </header>
//         )}

//         {/* PAGE CONTENT */}
//         <div
//           className={
//             isAdmin
//               ? "ct-admin-content"
//               : "ct-content"
//           }
//         >

//           {/* PAGE HEADING */}
//           <section
//             className={
//               isAdmin
//                 ? "ct-admin-heading"
//                 : "ct-map-heading"
//             }
//           >

//             <div>

//               <span
//                 className={
//                   isAdmin
//                     ? "ct-admin-eyebrow"
//                     : "ct-welcome-label"
//                 }
//               >
//                 {isAdmin
//                   ? "ADMINISTRATION PANEL"
//                   : "COMMUNITY OVERVIEW"}
//               </span>

//               <h1>Issue Map</h1>

//               <p>
//                 Explore infrastructure complaints reported by citizens.
//               </p>

//             </div>

//             {!isAdmin && (
//               <Link
//                 to="/report-issue"
//                 className="ct-new-report-button"
//               >
//                 <Plus size={18} />
//                 Report an Issue
//               </Link>
//             )}

//           </section>

//           {/* MAP SUMMARY */}
//           <section className="ct-map-summary">

//             <div className="ct-map-summary-card">

//               <div className="ct-map-summary-icon">
//                 <ClipboardList size={22} />
//               </div>

//               <div>
//                 <strong>
//                   {loading ? "—" : reports.length}
//                 </strong>
//                 <span>Total Reports</span>
//               </div>

//             </div>

//             <div className="ct-map-summary-card">

//               <div className="ct-map-summary-icon">
//                 <MapPin size={22} />
//               </div>

//               <div>
//                 <strong>
//                   {loading ? "—" : validLocationCount}
//                 </strong>
//                 <span>Visible Locations</span>
//               </div>

//             </div>

//             <div className="ct-map-summary-card">

//               <div className="ct-map-summary-icon">
//                 <Filter size={22} />
//               </div>

//               <div>
//                 <strong>
//                   {loading ? "—" : filteredReports.length}
//                 </strong>
//                 <span>Filtered Reports</span>
//               </div>

//             </div>

//           </section>

//           {/* MAP PANEL */}
//           <section
//             className={
//               isAdmin
//                 ? "ct-admin-panel ct-map-panel-main"
//                 : "ct-panel ct-map-panel-main"
//             }
//           >

// <div className="ct-map-panel-heading">

//   <div>
//     <h2>
//       <Map size={21} />
//       {isAdmin
//         ? "Live Geographic Monitoring"
//         : "Community Issue Locations"}
//     </h2>

//     <p>
//       {isAdmin
//         ? "Identify areas with high concentrations of civic complaints."
//         : "Select a marker to view complaint details."}
//     </p>
//   </div>

//   <div className="ct-map-actions">

//     {isAdmin && (
//       <div className="ct-map-mode-switch">

//         <button
//           type="button"
//           className={adminMapMode === "heatmap" ? "active" : ""}
//           onClick={() => setAdminMapMode("heatmap")}
//         >
//           Heat Map
//         </button>

//         <button
//           type="button"
//           className={adminMapMode === "markers" ? "active" : ""}
//           onClick={() => setAdminMapMode("markers")}
//         >
//           Markers
//         </button>

//       </div>
//     )}

//     <button
//       className="ct-map-refresh"
//       onClick={fetchReports}
//       disabled={loading}
//       type="button"
//     >
//       <RefreshCw
//         size={16}
//         className={loading ? "ct-spin" : ""}
//       />
//       Refresh
//     </button>

//   </div>

// </div>

//             {/* FILTERS */}
//             <div className="ct-map-filters">

//               <div className="ct-map-filter-group">

//                 <label htmlFor="map-category">
//                   Category
//                 </label>

//                 <select
//                   id="map-category"
//                   value={category}
//                   onChange={e => setCategory(e.target.value)}
//                 >
//                   {categories.map(item => (
//                     <option key={item} value={item}>
//                       {item === "All"
//                         ? "All Categories"
//                         : item}
//                     </option>
//                   ))}
//                 </select>

//               </div>

//               <div className="ct-map-filter-group">

//                 <label htmlFor="map-status">
//                   Status
//                 </label>

//                 <select
//                   id="map-status"
//                   value={status}
//                   onChange={e => setStatus(e.target.value)}
//                 >
//                   {statuses.map(item => (
//                     <option key={item} value={item}>
//                       {item === "All"
//                         ? "All Statuses"
//                         : item}
//                     </option>
//                   ))}
//                 </select>

//               </div>

//               <button
//                 className="ct-map-reset"
//                 type="button"
//                 onClick={() => {
//                   setCategory("All");
//                   setStatus("All");
//                   setSearch("");
//                 }}
//               >
//                 Reset filters
//               </button>

//             </div>

//             {/* CATEGORY LEGEND */}
// {/* MAP LEGEND */}
// <div className="ct-map-legend">

//   <span className="ct-map-legend-title">
//     {isAdmin ? "Report volume:" : "Categories:"}
//   </span>

//   {isAdmin ? (
//     Object.entries(reportVolumeColors).map(([name, color]) => (
//       <div key={name} className="ct-map-legend-item">
//         <span
//           className="ct-map-legend-dot"
//           style={{ backgroundColor: color }}
//         />
//         {name} (
//         {name === "Low"
//           ? "1–2"
//           : name === "Medium"
//             ? "3–5"
//             : "6+"}
//         )
//       </div>
//     ))
//   ) : (
//     Object.entries(categoryColors).map(([name, color]) => (
//       <div key={name} className="ct-map-legend-item">
//         <span
//           className="ct-map-legend-dot"
//           style={{ backgroundColor: color }}
//         />
//         {name}
//       </div>
//     ))
//   )}

// </div>

//             {/* MAP */}
//             <div className="ct-map-canvas">

//               {loading && (
//                 <div className="ct-map-loading">
//                   <RefreshCw
//                     size={24}
//                     className="ct-spin"
//                   />
//                   <span>Loading complaint locations...</span>
//                 </div>
//               )}

//               {!loading && error && (
//                 <div className="ct-map-error">

//                   <AlertCircle size={25} />

//                   <h3>
//                     Unable to load the issue map
//                   </h3>

//                   <p>{error}</p>

//                   <button
//                     type="button"
//                     onClick={fetchReports}
//                   >
//                     Try Again
//                   </button>

//                 </div>
//               )}

//               {!loading && !error && (
//                 <MapContainer
//                   center={[20.5937, 78.9629]}
//                   zoom={5}
//                   scrollWheelZoom={true}
//                   className="ct-leaflet-map"
//                 >

//                   <TileLayer
//                     attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
//                     url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
//                   />

// <MapBounds reports={mapItems} />

// {/* ADMIN HEATMAP */}
// {isAdmin && (
//   <HeatmapLayer
//     reports={filteredClusters}
//     enabled={adminMapMode === "heatmap"}
//   />
// )}

// {/* ADMIN CLUSTER MARKERS */}
// {isAdmin && adminMapMode === "markers" &&
//   filteredClusters.map(cluster => {
//     const coordinates = cluster.location?.coordinates;

//     if (!coordinates || coordinates.length !== 2) {
//       return null;
//     }

//     const [longitude, latitude] = coordinates;

//     if (
//       !Number.isFinite(latitude) ||
//       !Number.isFinite(longitude)
//     ) {
//       return null;
//     }

//     const reportCount = cluster.reportCount || 1;
//     const volumeLevel = getReportVolumeLevel(reportCount);
//     const color = reportVolumeColors[volumeLevel];

//     return (
//       <CircleMarker
//         key={cluster._id}
//         center={[latitude, longitude]}
//         radius={Math.min(10 + reportCount * 1.5, 20)}
//         pathOptions={{
//           color,
//           fillColor: color,
//           fillOpacity: 0.9,
//           weight: 3
//         }}
//       >
//         <Popup>
//           <div className="ct-map-popup">
//             <div className="ct-map-popup-content">
//               <span className="ct-map-popup-category">
//                 {cluster.category}
//               </span>

//               <h3>{cluster.title}</h3>

//               <p>
//                 <strong>Total reports:</strong> {reportCount}
//               </p>

//               <p>
//                 <strong>Unique citizens:</strong>{" "}
//                 {cluster.uniqueCitizenCount || 0}
//               </p>

//               <p>
//                 <strong>Report volume:</strong> {volumeLevel}
//               </p>

//               <hr />

//               <strong>Individual complaints</strong>

//               {(cluster.complaints || []).map(complaint => (
//                 <div
//                   key={complaint._id}
//                   style={{
//                     borderTop: "1px solid #ddd",
//                     paddingTop: "8px",
//                     marginTop: "8px"
//                   }}
//                 >
//                   <strong>{complaint.title}</strong>

//                   <p>
//                     ID: {complaint.complaintId}
//                   </p>

//                   <p>
//                     Status: {complaint.status}
//                   </p>

//                   <p>
//                     {complaint.description}
//                   </p>

//                   {complaint.images?.[0]?.url && (
//                     <img
//                       src={complaint.images[0].url}
//                       alt={complaint.title}
//                       className="ct-map-popup-image"
//                     />
//                   )}
//                 </div>
//               ))}
//             </div>
//           </div>
//         </Popup>
//       </CircleMarker>
//     );
//   })
// }

// {/* CITIZEN INDIVIDUAL COMPLAINT MARKERS */}
// {!isAdmin &&
//   filteredReports.map(report => {
//     const coordinates = report.location?.coordinates;

//     if (!coordinates || coordinates.length !== 2) {
//       return null;
//     }

//     const [longitude, latitude] = coordinates;

//     if (
//       !Number.isFinite(latitude) ||
//       !Number.isFinite(longitude)
//     ) {
//       return null;
//     }

//     const color =
//       categoryColors[report.category] ||
//       categoryColors.Other;

//     const currentStatus =
//       statusClass[report.status] || "pending";

//     return (
//       <CircleMarker
//         key={report._id}
//         center={[latitude, longitude]}
//         radius={9}
//         pathOptions={{
//           color,
//           fillColor: color,
//           fillOpacity: 0.85,
//           weight: 2
//         }}
//       >
//         <Popup>
//           <div className="ct-map-popup">
//             {report.images?.[0]?.url && (
//               <img
//                 src={report.images[0].url}
//                 alt={report.title}
//                 className="ct-map-popup-image"
//               />
//             )}

//             <div className="ct-map-popup-content">
//               <span className="ct-map-popup-category">
//                 {report.category}
//               </span>

//               <h3>{report.title}</h3>

//               <p className="ct-map-popup-id">
//                 ID: {report.complaintId}
//               </p>

//               <p className="ct-map-popup-description">
//                 {report.description}
//               </p>

//               <span className={`ct-status ${currentStatus}`}>
//                 {report.status}
//               </span>

//               <p className="ct-map-popup-date">
//                 Reported:{" "}
//                 {report.createdAt
//                   ? new Date(report.createdAt).toLocaleDateString("en-IN")
//                   : "Date unavailable"}
//               </p>
//             </div>
//           </div>
//         </Popup>
//       </CircleMarker>
//     );
//   })
// }
//                  {(!isAdmin || adminMapMode === "markers") &&
//   filteredReports.map((report) => {

//                     const coordinates =
//                       report.location?.coordinates;

//                     if (
//                       !coordinates ||
//                       coordinates.length !== 2
//                     ) {
//                       return null;
//                     }

//                     const longitude = coordinates[0];
//                     const latitude = coordinates[1];

//                     if (
//                       !Number.isFinite(latitude) ||
//                       !Number.isFinite(longitude) ||
//                       latitude < -90 ||
//                       latitude > 90 ||
//                       longitude < -180 ||
//                       longitude > 180
//                     ) {
//                       return null;
//                     }

//                     const color =
//                       categoryColors[report.category] ||
//                       categoryColors.Other;

//                     const currentStatus =
//                       statusClass[report.status] || "pending";

//                     return (
//                       <CircleMarker
//                         key={report._id}
//                         center={[latitude, longitude]}
//                         radius={9}
//                         pathOptions={{
//                           color,
//                           fillColor: color,
//                           fillOpacity: 0.85,
//                           weight: 2
//                         }}
//                       >

//                         <Popup>

//                           <div className="ct-map-popup">

//                             {report.images?.[0]?.url && (
//                               <img
//                                 src={report.images[0].url}
//                                 alt={report.title}
//                                 className="ct-map-popup-image"
//                               />
//                             )}

//                             <div className="ct-map-popup-content">

//                               <span className="ct-map-popup-category">
//                                 {report.category}
//                               </span>

//                               <h3>{report.title}</h3>

//                               <p className="ct-map-popup-id">
//                                 ID: {report.complaintId}
//                               </p>

//                               <p className="ct-map-popup-description">
//                                 {report.description}
//                               </p>

//                               <span
//                                 className={`ct-status ${currentStatus}`}
//                               >
//                                 {report.status}
//                               </span>

//                               <p className="ct-map-popup-date">
//                                 Reported:{" "}
//                                 {report.createdAt
//                                   ? new Date(
//                                       report.createdAt
//                                     ).toLocaleDateString("en-IN")
//                                   : "Date unavailable"}
//                               </p>

//                             </div>

//                           </div>

//                         </Popup>

//                       </CircleMarker>
//                     );
//                   })}

//                 </MapContainer>
//               )}

//              {!loading &&
//   !error &&
//   validLocationCount === 0 && (
//     <div className="ct-map-empty-overlay">
//       <MapPin size={25} />

//       <strong>
//         No locations to display
//       </strong>

//       <span>
//         {isAdmin
//           ? "No complaint clusters match these filters."
//           : "Try changing your filters or search."}
//       </span>
//     </div>
// )}

//             </div>

//             {/* MAP FOOTER */}
//             <div className="ct-map-footer">

//               <span>
//                 Showing {validLocationCount} mapped locations
//               </span>

//               <span>
//                 Map data © OpenStreetMap contributors
//               </span>

//             </div>

//           </section>

//           {/* CITIZEN-ONLY NOTE */}
//           {!isAdmin && (
//             <div className="ct-map-note">

//               <MapPin size={18} />

//               <p>
//                 Help improve your community. Report an infrastructure
//                 issue to make it visible on the CivicTrack map.
//               </p>

//               <Link to="/report-issue">
//                 Report Issue
//               </Link>

//             </div>
//           )}

//         </div>
//       </main>
//     </div>
//   );
// }

// export default MapView;

import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import L from "leaflet";
import "leaflet.heat";
import {
  MapContainer,
  TileLayer,
  CircleMarker,
  Marker,
  Popup,
  useMap
} from "react-leaflet";

import {
  Leaf,
  LayoutDashboard,
  FileText,
  MapPin,
  LogOut,
  Plus,
  Search,
  Menu,
  X,
  Filter,
  Map,
  ClipboardList,
  RefreshCw,
  AlertCircle,
  ShieldCheck
} from "lucide-react";

import "leaflet/dist/leaflet.css";

import API from "../services/api";
import { useAuth } from "../context/AuthContext";

// Categories
const categories = [
  "All",
  "Pothole",
  "Garbage",
  "Streetlight",
  "Water Leakage",
  "Road Damage",
  "Drainage",
  "Other"
];

// Complaint statuses
const statuses = [
  "All",
  "Pending",
  "Under Review",
  "In Progress",
  "Resolved",
  "Rejected"
];

// Marker colors
const categoryColors = {
  Pothole: "#e76f61",
  Garbage: "#45a779",
  Streetlight: "#dca83f",
  "Water Leakage": "#4b9bd4",
  "Road Damage": "#e58b4c",
  Drainage: "#9274c8",
  Other: "#82918a"
};
const reportVolumeColors = {
  Low: "#eab308",
  Medium: "#f97316",
  High: "#ef4444"
};

// Create a numbered circular marker for each complaint cluster.
const createClusterIcon = (count, volumeLevel) => {
  const color = reportVolumeColors[volumeLevel] || reportVolumeColors.Low;
  const displayCount =
    count >= 200 ? "200+" :
    count >= 50 ? "50+" :
    count >= 20 ? "20+" :
    String(count);

  return L.divIcon({
    className: "ct-cluster-marker-wrapper",
    html: `
      <div style="
        width: 58px;
        height: 58px;
        border-radius: 50%;
        background: ${color};
        border: 3px solid #ffffff;
        box-shadow: 0 3px 10px rgba(0, 0, 0, 0.3);
        display: flex;
        align-items: center;
        justify-content: center;
        color: #ffffff;
        font-size: 19px;
        font-weight: 800;
        font-family: Arial, sans-serif;
      ">
        ${displayCount}
      </div>
    `,
    iconSize: [58, 58],
    iconAnchor: [29, 29],
    popupAnchor: [0, -29]
  });
};

const getReportVolumeLevel = (count) => {
  if (count >= 6) return "High";
  if (count >= 3) return "Medium";
  return "Low";
};
// Status CSS classes
const statusClass = {
  Pending: "pending",
  "Under Review": "review",
  "In Progress": "progress",
  Resolved: "resolved",
  Rejected: "rejected"
};

// Automatically adjust map to complaint locations
function MapBounds({ reports }) {
  const map = useMap();

  useEffect(() => {
    const points = reports
      .filter(
        report =>
          report.location?.coordinates?.length === 2
      )
      .map(report => [
        report.location.coordinates[1],
        report.location.coordinates[0]
      ])
      .filter(([lat, lng]) =>
        Number.isFinite(lat) &&
        Number.isFinite(lng) &&
        lat >= -90 &&
        lat <= 90 &&
        lng >= -180 &&
        lng <= 180
      );

    if (points.length === 1) {
      map.setView(points[0], 14);
    } else if (points.length > 1) {
      map.fitBounds(points, {
        padding: [45, 45],
        maxZoom: 14
      });
    }
  }, [map, reports]);

  return null;
}
function HeatmapLayer({ reports, enabled }) {
  const map = useMap();

  useEffect(() => {
    let heatLayer = null;

    const createHeatmap = () => {
      if (!enabled) {
        return;
      }

      console.log("Heatmap enabled");
      console.log("Clusters received:", reports);

      if (!reports || reports.length === 0) {
        console.warn("No clusters available for heatmap.");
        return;
      }

      if (typeof L.heatLayer !== "function") {
        console.error(
          "Leaflet heat plugin is not loaded. Check leaflet.heat installation."
        );
        return;
      }

      const heatPoints = reports
        .filter(cluster =>
          cluster.location?.coordinates?.length === 2
        )
        .map(cluster => {
          const [longitude, latitude] =
            cluster.location.coordinates;

          const reportCount = cluster.reportCount || 1;

          // Stronger heat for clusters with more reports.
          const intensity = Math.min(
            reportCount / 6,
            1
          );

          return [
            latitude,
            longitude,
            Math.max(intensity, 0.25)
          ];
        })
        .filter(([lat, lng]) =>
          Number.isFinite(lat) &&
          Number.isFinite(lng) &&
          lat >= -90 &&
          lat <= 90 &&
          lng >= -180 &&
          lng <= 180
        );

      console.log("Heatmap points:", heatPoints);

      if (heatPoints.length === 0) {
        console.warn("No valid GPS coordinates for heatmap.");
        return;
      }

      heatLayer = L.heatLayer(heatPoints, {
        radius: 35,
        blur: 25,
        maxZoom: 17,
        max: 1,
        minOpacity: 0.45,
        gradient: {
          0.2: "#ffff00",
          0.4: "#ffb000",
          0.6: "#ff7800",
          0.8: "#ff3300",
          1.0: "#d00000"
        }
      });

      heatLayer.addTo(map);

      console.log("Heatmap successfully added to map.");
    };

    createHeatmap();

    return () => {
      if (heatLayer && map.hasLayer(heatLayer)) {
        map.removeLayer(heatLayer);
      }
    };
  }, [map, reports, enabled]);

  return null;
}
function MapView() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  // Role detection
  const isAdmin = user?.role === "admin";

  const firstName = user?.name
    ? user.name.trim().split(" ")[0]
    : isAdmin
      ? "Admin"
      : "Citizen";

  // State
  const [reports, setReports] = useState([]);
  const [clusters, setClusters] = useState([]);
  const [category, setCategory] = useState("All");
  const [status, setStatus] = useState("All");
  const [search, setSearch] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [adminMapMode, setAdminMapMode] = useState("heatmap");
  // Fetch public complaints
  // const fetchReports = async () => {
  //   try {
  //     setLoading(true);
  //     setError("");

  //     const response = await API.get("/complaints/map");

  //     setReports(response.data.complaints || []);
  //   } catch (err) {
  //     console.error("Map reports error:", err);

  //     setError(
  //       err.response?.data?.message ||
  //       "Unable to load complaint locations."
  //     );
  //   } finally {
  //     setLoading(false);
  //   }
  // };
  const fetchReports = async () => {
  try {
    setLoading(true);
    setError("");

    // Keep individual complaints for the citizen map
    // and for the admin report summary.
    const reportsResponse = await API.get("/complaints/map");

    setReports(reportsResponse.data.complaints || []);

    // Admin map uses grouped complaint clusters.
    if (isAdmin) {
      const clustersResponse = await API.get("/complaints/clusters");

      setClusters(clustersResponse.data.clusters || []);
    } else {
      setClusters([]);
    }

  } catch (err) {
    console.error("Map data error:", err);

    setError(
      err.response?.data?.message ||
      "Unable to load complaint locations."
    );
  } finally {
    setLoading(false);
  }
};

  useEffect(() => {
  fetchReports();
}, [isAdmin]);

  // Search and filtering
  const filteredReports = useMemo(() => {
    const query = search.trim().toLowerCase();

    return reports.filter(report => {
      const categoryMatch =
        category === "All" ||
        report.category === category;

      const statusMatch =
        status === "All" ||
        report.status === status;

      const searchMatch =
        !query ||
        [
          report.title,
          report.description,
          report.category,
          report.complaintId
        ]
          .filter(Boolean)
          .some(value =>
            String(value).toLowerCase().includes(query)
          );

      return categoryMatch && statusMatch && searchMatch;
    });
  }, [reports, category, status, search]);


  const filteredClusters = useMemo(() => {
  const query = search.trim().toLowerCase();

  return clusters.filter(cluster => {
    const categoryMatch =
      category === "All" ||
      cluster.category === category;

    const clusterComplaints = cluster.complaints || [];

    const statusMatch =
      status === "All" ||
      clusterComplaints.some(
        complaint => complaint.status === status
      );

    const searchMatch =
      !query ||
      [
        cluster.title,
        cluster.category,
        ...clusterComplaints.map(c => c.title),
        ...clusterComplaints.map(c => c.description),
        ...clusterComplaints.map(c => c.complaintId)
      ]
        .filter(Boolean)
        .some(value =>
          String(value).toLowerCase().includes(query)
        );

    return categoryMatch && statusMatch && searchMatch;
  });
}, [clusters, category, status, search]);


const mapItems = isAdmin
  ? filteredClusters
  : filteredReports;

  // Count valid GPS locations
  // const validLocationCount = useMemo(() => {
  //   return filteredReports.filter(report => {
  //     const coordinates = report.location?.coordinates;

  //     if (!coordinates || coordinates.length !== 2) {
  //       return false;
  //     }

  //     const [lng, lat] = coordinates;

  //     return (
  //       Number.isFinite(lat) &&
  //       Number.isFinite(lng) &&
  //       lat >= -90 &&
  //       lat <= 90 &&
  //       lng >= -180 &&
  //       lng <= 180
  //     );
  //   }).length;
  // }, [filteredReports]);

  const validLocationCount = useMemo(() => {
  return mapItems.filter(item => {
    const coordinates = item.location?.coordinates;

    if (!coordinates || coordinates.length !== 2) {
      return false;
    }

    const [lng, lat] = coordinates;

    return (
      Number.isFinite(lat) &&
      Number.isFinite(lng) &&
      lat >= -90 &&
      lat <= 90 &&
      lng >= -180 &&
      lng <= 180
    );
  }).length;
}, [mapItems]);

  // Logout
  const handleLogout = async () => {
    try {
      await logout();
      navigate("/login");
    } catch (err) {
      console.error("Logout error:", err);
    }
  };

  // Close sidebar after navigation
  const closeSidebar = () => {
    setSidebarOpen(false);
  };

  return (
    <div
      className={
        isAdmin
          ? "ct-admin ct-admin-map-page"
          : "ct-dashboard ct-map-page"
      }
    >

      {/* MOBILE SIDEBAR OVERLAY */}
      {sidebarOpen && (
        <button
          className={
            isAdmin
              ? "ct-admin-overlay"
              : "ct-sidebar-overlay"
          }
          onClick={closeSidebar}
          aria-label="Close navigation"
        />
      )}

      {/* ================================= */}
      {/* ADMIN SIDEBAR */}
      {/* ================================= */}

      {isAdmin ? (
        <aside
          className={`ct-admin-sidebar ${
            sidebarOpen ? "open" : ""
          }`}
        >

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
              onClick={closeSidebar}
              aria-label="Close sidebar"
            >
              <X size={20} />
            </button>

          </div>

          <div className="ct-admin-section-label">
            MANAGEMENT
          </div>

          {/* <nav className="ct-admin-nav">

            <button
              onClick={() => {
                navigate("/admin");
                closeSidebar();
              }}
            >
              <LayoutDashboard size={19} />
              Dashboard
            </button>

            <button className="active">
              <Map size={19} />
              Issue Map
            </button>

          </nav> */}
          <nav className="ct-admin-nav">

  <button
    onClick={() => {
      navigate("/admin");
      closeSidebar();
    }}
  >
    <LayoutDashboard size={19} />
    Overview
  </button>

  <button className="active">
    <Map size={19} />
    Live Monitoring
  </button>

</nav>

          <div className="ct-admin-sidebar-bottom">

            <div className="ct-admin-profile">

              <div className="ct-admin-avatar">
                {firstName.charAt(0).toUpperCase()}
              </div>

              <div className="ct-admin-profile-info">
                <strong>
                  {user?.name || "Administrator"}
                </strong>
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
      ) : (

        /* ================================= */
        /* CITIZEN SIDEBAR */
        /* ================================= */

        <aside
          className={`ct-sidebar ${
            sidebarOpen ? "open" : ""
          }`}
        >

          <div className="ct-brand">

            <div className="ct-brand-icon">
              <Leaf size={25} />
            </div>

            <span>CivicTrack</span>

            <button
              className="ct-mobile-close"
              onClick={closeSidebar}
              aria-label="Close sidebar"
            >
              <X size={21} />
            </button>

          </div>

          <Link
            to="/report-issue"
            className="ct-report-button"
            onClick={closeSidebar}
          >
            <Plus size={19} />
            <span>Report an Issue</span>
          </Link>

          <nav className="ct-navigation">

            <Link
              to="/dashboard"
              className="ct-nav-link"
              onClick={closeSidebar}
            >
              <LayoutDashboard size={20} />
              <span>Dashboard</span>
            </Link>

            <Link
              to="/my-reports"
              className="ct-nav-link"
              onClick={closeSidebar}
            >
              <FileText size={20} />
              <span>My Reports</span>
            </Link>

            <Link
              to="/map"
              className="ct-nav-link active"
              onClick={closeSidebar}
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
      )}

      {/* ================================= */}
      {/* MAIN CONTENT */}
      {/* ================================= */}

      <main
        className={
          isAdmin
            ? "ct-admin-main"
            : "ct-main"
        }
      >

        {/* TOPBAR */}
        {isAdmin ? (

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
              <strong>Issue Map</strong>
            </div>

            <div className="ct-admin-top-user">

              <div className="ct-admin-top-avatar">
                {firstName.charAt(0).toUpperCase()}
              </div>

              <div>
                <strong>{user?.name || "Admin"}</strong>
                <span>Administrator</span>
              </div>

            </div>

          </header>

        ) : (

          <header className="ct-topbar">

            <button
              className="ct-menu-button"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu size={23} />
            </button>

            <div className="ct-search">

              <Search size={19} />

              <input
                type="text"
                placeholder="Search issues..."
                value={search}
                onChange={e => setSearch(e.target.value)}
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
        )}

        {/* PAGE CONTENT */}
        <div
          className={
            isAdmin
              ? "ct-admin-content"
              : "ct-content"
          }
        >

          {/* PAGE HEADING */}
          <section
            className={
              isAdmin
                ? "ct-admin-heading"
                : "ct-map-heading"
            }
          >

            <div>

              <span
                className={
                  isAdmin
                    ? "ct-admin-eyebrow"
                    : "ct-welcome-label"
                }
              >
                {isAdmin
                  ? "ADMINISTRATION PANEL"
                  : "COMMUNITY OVERVIEW"}
              </span>

              <h1>Issue Map</h1>

              <p>
                Explore infrastructure complaints reported by citizens.
              </p>

            </div>

            {!isAdmin && (
              <Link
                to="/report-issue"
                className="ct-new-report-button"
              >
                <Plus size={18} />
                Report an Issue
              </Link>
            )}

          </section>

          {/* MAP SUMMARY */}
          <section className="ct-map-summary">

            <div className="ct-map-summary-card">

              <div className="ct-map-summary-icon">
                <ClipboardList size={22} />
              </div>

              <div>
                <strong>
                  {loading ? "—" : reports.length}
                </strong>
                <span>Total Reports</span>
              </div>

            </div>

            <div className="ct-map-summary-card">

              <div className="ct-map-summary-icon">
                <MapPin size={22} />
              </div>

              <div>
                <strong>
                  {loading ? "—" : validLocationCount}
                </strong>
                <span>Visible Locations</span>
              </div>

            </div>

            <div className="ct-map-summary-card">

              <div className="ct-map-summary-icon">
                <Filter size={22} />
              </div>

              <div>
                <strong>
                  {loading ? "—" : filteredReports.length}
                </strong>
                <span>Filtered Reports</span>
              </div>

            </div>

          </section>

          {/* MAP PANEL */}
          <section
            className={
              isAdmin
                ? "ct-admin-panel ct-map-panel-main"
                : "ct-panel ct-map-panel-main"
            }
          >

<div className="ct-map-panel-heading">

  <div>
    <h2>
      <Map size={21} />
      {isAdmin
        ? "Live Geographic Monitoring"
        : "Community Issue Locations"}
    </h2>

    <p>
      {isAdmin
        ? "Identify areas with high concentrations of civic complaints."
        : "Select a marker to view complaint details."}
    </p>
  </div>

  <div className="ct-map-actions">

    {isAdmin && (
      <div className="ct-map-mode-switch">

        <button
          type="button"
          className={adminMapMode === "heatmap" ? "active" : ""}
          onClick={() => setAdminMapMode("heatmap")}
        >
          Heat Map
        </button>

        <button
          type="button"
          className={adminMapMode === "markers" ? "active" : ""}
          onClick={() => setAdminMapMode("markers")}
        >
          Markers
        </button>

      </div>
    )}

    <button
      className="ct-map-refresh"
      onClick={fetchReports}
      disabled={loading}
      type="button"
    >
      <RefreshCw
        size={16}
        className={loading ? "ct-spin" : ""}
      />
      Refresh
    </button>

  </div>

</div>

            {/* FILTERS */}
            <div className="ct-map-filters">

              <div className="ct-map-filter-group">

                <label htmlFor="map-category">
                  Category
                </label>

                <select
                  id="map-category"
                  value={category}
                  onChange={e => setCategory(e.target.value)}
                >
                  {categories.map(item => (
                    <option key={item} value={item}>
                      {item === "All"
                        ? "All Categories"
                        : item}
                    </option>
                  ))}
                </select>

              </div>

              <div className="ct-map-filter-group">

                <label htmlFor="map-status">
                  Status
                </label>

                <select
                  id="map-status"
                  value={status}
                  onChange={e => setStatus(e.target.value)}
                >
                  {statuses.map(item => (
                    <option key={item} value={item}>
                      {item === "All"
                        ? "All Statuses"
                        : item}
                    </option>
                  ))}
                </select>

              </div>

              <button
                className="ct-map-reset"
                type="button"
                onClick={() => {
                  setCategory("All");
                  setStatus("All");
                  setSearch("");
                }}
              >
                Reset filters
              </button>

            </div>

            {/* CATEGORY LEGEND */}
{/* MAP LEGEND */}
<div className="ct-map-legend">

  <span className="ct-map-legend-title">
    {isAdmin ? "Report volume:" : "Categories:"}
  </span>

  {isAdmin ? (
    Object.entries(reportVolumeColors).map(([name, color]) => (
      <div key={name} className="ct-map-legend-item">
        <span
          className="ct-map-legend-dot"
          style={{ backgroundColor: color }}
        />
        {name} (
        {name === "Low"
          ? "1–2"
          : name === "Medium"
            ? "3–5"
            : "6+"}
        )
      </div>
    ))
  ) : (
    Object.entries(categoryColors).map(([name, color]) => (
      <div key={name} className="ct-map-legend-item">
        <span
          className="ct-map-legend-dot"
          style={{ backgroundColor: color }}
        />
        {name}
      </div>
    ))
  )}

</div>

            {/* MAP */}
            <div className="ct-map-canvas">

              {loading && (
                <div className="ct-map-loading">
                  <RefreshCw
                    size={24}
                    className="ct-spin"
                  />
                  <span>Loading complaint locations...</span>
                </div>
              )}

              {!loading && error && (
                <div className="ct-map-error">

                  <AlertCircle size={25} />

                  <h3>
                    Unable to load the issue map
                  </h3>

                  <p>{error}</p>

                  <button
                    type="button"
                    onClick={fetchReports}
                  >
                    Try Again
                  </button>

                </div>
              )}

              {!loading && !error && (
                <MapContainer
                  center={[20.5937, 78.9629]}
                  zoom={5}
                  scrollWheelZoom={true}
                  className="ct-leaflet-map"
                >

                  <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  />

<MapBounds reports={mapItems} />

{/* ADMIN HEATMAP */}
{isAdmin && (
  <HeatmapLayer
    reports={filteredClusters}
    enabled={adminMapMode === "heatmap"}
  />
)}

{/* ADMIN CLUSTER MARKERS */}
{isAdmin && adminMapMode === "markers" &&
  filteredClusters.map(cluster => {
    const coordinates = cluster.location?.coordinates;

    if (!coordinates || coordinates.length !== 2) {
      return null;
    }

    const [longitude, latitude] = coordinates;

    if (
      !Number.isFinite(latitude) ||
      !Number.isFinite(longitude) ||
      latitude < -90 ||
      latitude > 90 ||
      longitude < -180 ||
      longitude > 180
    ) {
      return null;
    }

    const reportCount = cluster.reportCount || 1;
    const volumeLevel =
      cluster.reportVolumeLevel || getReportVolumeLevel(reportCount);
    const clusterIcon = createClusterIcon(reportCount, volumeLevel);

    return (
      <Marker
        key={cluster._id}
        position={[latitude, longitude]}
        icon={clusterIcon}
      >
        <Popup>
          <div className="ct-map-popup">
            <div className="ct-map-popup-content">
              <span className="ct-map-popup-category">
                {cluster.category}
              </span>

              <h3>{cluster.title}</h3>

              <p>
                <strong>Total reports:</strong> {reportCount}
              </p>

              <p>
                <strong>Unique citizens:</strong>{" "}
                {cluster.uniqueCitizenCount || 0}
              </p>

              <p>
                <strong>Report volume:</strong> {volumeLevel}
              </p>

              <hr />

              <strong>Individual complaints</strong>

              {(cluster.complaints || []).map(complaint => (
                <div
                  key={complaint._id}
                  style={{
                    borderTop: "1px solid #ddd",
                    paddingTop: "8px",
                    marginTop: "8px"
                  }}
                >
                  <strong>{complaint.title}</strong>

                  <p>ID: {complaint.complaintId}</p>
                  <p>Status: {complaint.status}</p>
                  <p>{complaint.description}</p>

                  {complaint.images?.[0]?.url && (
                    <img
                      src={complaint.images[0].url}
                      alt={complaint.title}
                      className="ct-map-popup-image"
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        </Popup>
      </Marker>
    );
  })
}

{/* CITIZEN INDIVIDUAL COMPLAINT MARKERS */}
{!isAdmin &&
  filteredReports.map(report => {
    const coordinates = report.location?.coordinates;

    if (!coordinates || coordinates.length !== 2) {
      return null;
    }

    const [longitude, latitude] = coordinates;

    if (
      !Number.isFinite(latitude) ||
      !Number.isFinite(longitude)
    ) {
      return null;
    }

    const color =
      categoryColors[report.category] ||
      categoryColors.Other;

    const currentStatus =
      statusClass[report.status] || "pending";

    return (
      <CircleMarker
        key={report._id}
        center={[latitude, longitude]}
        radius={9}
        pathOptions={{
          color,
          fillColor: color,
          fillOpacity: 0.85,
          weight: 2
        }}
      >
        <Popup>
          <div className="ct-map-popup">
            {report.images?.[0]?.url && (
              <img
                src={report.images[0].url}
                alt={report.title}
                className="ct-map-popup-image"
              />
            )}

            <div className="ct-map-popup-content">
              <span className="ct-map-popup-category">
                {report.category}
              </span>

              <h3>{report.title}</h3>

              <p className="ct-map-popup-id">
                ID: {report.complaintId}
              </p>

              <p className="ct-map-popup-description">
                {report.description}
              </p>

              <span className={`ct-status ${currentStatus}`}>
                {report.status}
              </span>

              <p className="ct-map-popup-date">
                Reported:{" "}
                {report.createdAt
                  ? new Date(report.createdAt).toLocaleDateString("en-IN")
                  : "Date unavailable"}
              </p>
            </div>
          </div>
        </Popup>
      </CircleMarker>
    );
  })
}

                </MapContainer>
              )}

             {!loading &&
  !error &&
  validLocationCount === 0 && (
    <div className="ct-map-empty-overlay">
      <MapPin size={25} />

      <strong>
        No locations to display
      </strong>

      <span>
        {isAdmin
          ? "No complaint clusters match these filters."
          : "Try changing your filters or search."}
      </span>
    </div>
)}

            </div>

            {/* MAP FOOTER */}
            <div className="ct-map-footer">

              <span>
                Showing {validLocationCount} mapped locations
              </span>

              <span>
                Map data © OpenStreetMap contributors
              </span>

            </div>

          </section>

          {/* CITIZEN-ONLY NOTE */}
          {!isAdmin && (
            <div className="ct-map-note">

              <MapPin size={18} />

              <p>
                Help improve your community. Report an infrastructure
                issue to make it visible on the CivicTrack map.
              </p>

              <Link to="/report-issue">
                Report Issue
              </Link>

            </div>
          )}

        </div>
      </main>
    </div>
  );
}

export default MapView;

             