
// import { Routes, Route, Navigate } from "react-router-dom";

// import Login from "./pages/Login";
// import Register from "./pages/Register";

// import Dashboard from "./pages/Dashboard";
// import AdminDashboard from "./pages/AdminDashboard";

// import ReportIssue from "./pages/ReportIssue";
// import MyReports from "./pages/MyReports";
// import MapView from "./pages/MapView";

// import ProtectedRoute from "./components/ProtectedRoute";
// import { useAuth } from "./context/AuthContext";

// import Home from "./pages/Home";
// import About from "./pages/About";


// function Home() {
//   const { user, loading } = useAuth();

//   if (loading) return <p>Loading...</p>;

//   if (!user) {
//     return <Navigate to="/login" replace />;
//   }

//   return (
//     <Navigate
//       to={user.role === "admin" ? "/admin" : "/dashboard"}
//       replace
//     />
//   );
// }

// function App() {
//   return (
//     <Routes>
//       {/* Home */}
//       <Route path="/" element={<Home />} />
//       {/* Public about page */}
// <Route path="/about" element={<About />} />

//       {/* Authentication */}
//       <Route path="/login" element={<Login />} />
//       <Route path="/register" element={<Register />} />

//       {/* Citizen Dashboard */}
//       <Route
//         path="/dashboard"
//         element={
//           <ProtectedRoute role="citizen">
//             <Dashboard />
//           </ProtectedRoute>
//         }
//       />

//       {/* Admin Dashboard */}
//       <Route
//         path="/admin"
//         element={
//           <ProtectedRoute role="admin">
//             <AdminDashboard />
//           </ProtectedRoute>
//         }
//       />

//       {/* Citizen Reports */}
//       <Route
//         path="/report-issue"
//         element={
//           <ProtectedRoute role="citizen">
//             <ReportIssue />
//           </ProtectedRoute>
//         }
//       />

//       <Route
//         path="/my-reports"
//         element={
//           <ProtectedRoute role="citizen">
//             <MyReports />
//           </ProtectedRoute>
//         }
//       />

//       {/* Map */}
//       <Route
//         path="/map"
//         element={
//           <ProtectedRoute>
//             <MapView />
//           </ProtectedRoute>
//         }
//       />

//       {/* Fallback */}
//       <Route path="*" element={<Navigate to="/" replace />} />
//     </Routes>
//   );
// }

// export default App;


import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";

import Home from "./pages/Home";
import About from "./pages/About";

import Dashboard from "./pages/Dashboard";
import AdminDashboard from "./pages/AdminDashboard";

import ReportIssue from "./pages/ReportIssue";
import MyReports from "./pages/MyReports";
import MapView from "./pages/MapView";

import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <Routes>
      {/* Public Pages */}
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />

      {/* Authentication */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Citizen Dashboard */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute role="citizen">
            <Dashboard />
          </ProtectedRoute>
        }
      />

      {/* Admin Dashboard */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute role="admin">
            <AdminDashboard />
          </ProtectedRoute>
        }
      />
       <Route
  path="/admin/live-monitoring"
  element={
    <ProtectedRoute allowedRoles={["admin"]}>
      <MapView />
    </ProtectedRoute>
  }
/>
      {/* Citizen Reports */}
      <Route
        path="/report-issue"
        element={
          <ProtectedRoute role="citizen">
            <ReportIssue />
          </ProtectedRoute>
        }
      />

      <Route
        path="/my-reports"
        element={
          <ProtectedRoute role="citizen">
            <MyReports />
          </ProtectedRoute>
        }
      />

      {/* Map */}
      <Route
        path="/map"
        element={
          <ProtectedRoute>
            <MapView />
          </ProtectedRoute>
        }
      />

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
