
// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import API from "../services/api";

// function ReportIssue() {
//   const navigate = useNavigate();

//   const [title, setTitle] = useState("");
//   const [description, setDescription] = useState("");
//   const [category, setCategory] = useState("Pothole");

//   const [images, setImages] = useState([]);
//   const [location, setLocation] = useState(null);
//   const [locationLoading, setLocationLoading] = useState(false);

//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState("");
//   const [submitting, setSubmitting] = useState(false);
  
//   const [previews, setPreviews] = useState([]);

//   // Clean up image preview URLs
//   useEffect(() => {
//   const urls = images.map((file) =>
//     URL.createObjectURL(file)
//   );

//   setPreviews(urls);

//   return () => {
//     urls.forEach((url) => URL.revokeObjectURL(url));
//   };
// }, [images]);

//   // Capture GPS location
//   const getLocation = () => {
//     setError("");
//     setSuccess("");

//     if (!navigator.geolocation) {
//       setError("Geolocation is not supported by your browser.");
//       return;
//     }

//     setLocationLoading(true);

//     navigator.geolocation.getCurrentPosition(
//       (position) => {
//         setLocation({
//           latitude: position.coords.latitude,
//           longitude: position.coords.longitude,
//           accuracy: position.coords.accuracy
//         });

//         setLocationLoading(false);
//       },
//       (err) => {
//         const messages = {
//           1: "Location permission denied. Please allow location access.",
//           2: "Unable to determine your location.",
//           3: "Location request timed out."
//         };

//         setError(messages[err.code] || "Unable to get location.");
//         setLocationLoading(false);
//       },
//       {
//         enableHighAccuracy: true,
//         timeout: 15000,
//         maximumAge: 0
//       }
//     );
//   };

//   // Validate selected photographs
//   const handleImages = (e) => {
//     const selected = Array.from(e.target.files || []);

//     setError("");

//     if (selected.length > 5) {
//       setError("You can upload a maximum of 5 images.");
//       e.target.value = "";
//       return;
//     }

//     const validTypes = [
//       "image/jpeg",
//       "image/png",
//       "image/webp"
//     ];

//     const invalid = selected.some(
//       (file) =>
//         !validTypes.includes(file.type) ||
//         file.size > 5 * 1024 * 1024
//     );

//     if (invalid) {
//       setError("Use JPG, PNG or WEBP images under 5 MB each.");
//       e.target.value = "";
//       return;
//     }

//     setImages(selected);
//   };

//   // Submit complaint
//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     setError("");
//     setSuccess("");

//     if (!location) {
//       setError("Please capture your GPS location first.");
//       return;
//     }

//     if (images.length === 0) {
//       setError("Please upload at least one photograph.");
//       return;
//     }

//     const formData = new FormData();

//     formData.append("title", title);
//     formData.append("description", description);
//     formData.append("category", category);

//     formData.append("latitude", location.latitude);
//     formData.append("longitude", location.longitude);

//     images.forEach((image) => {
//       formData.append("images", image);
//     });

//     try {
//       setSubmitting(true);

//       const response = await API.post(
//         "/complaints",
//         formData
//       );

//       const complaintId =
//         response.data.complaint.complaintId;

//       setSuccess(
//         `Complaint submitted successfully! ID: ${complaintId}`
//       );

//       setTimeout(() => {
//         navigate("/my-reports");
//       }, 1500);

//     } catch (err) {
//       setError(
//         err.response?.data?.message ||
//         "Unable to submit complaint."
//       );
//     } finally {
//       setSubmitting(false);
//     }
//   };

 

//   return (
//     <div className="report-page">
//       <div className="report-card">

//         <h1>Report an Issue</h1>

//         <p>
//           Help improve your community by reporting
//           infrastructure problems.
//         </p>

//         {error && (
//           <div className="error">{error}</div>
//         )}

//         {success && (
//           <div className="success">{success}</div>
//         )}

//         <form onSubmit={handleSubmit}>

//           <label>Issue Title</label>

//           <input
//             type="text"
//             placeholder="Example: Large pothole near main road"
//             value={title}
//             onChange={(e) => setTitle(e.target.value)}
//             maxLength={100}
//             required
//           />

//           <label>Issue Category</label>

//           <select
//             value={category}
//             onChange={(e) => setCategory(e.target.value)}
//           >
//             <option value="Pothole">Pothole</option>
//             <option value="Garbage">Garbage</option>
//             <option value="Streetlight">Broken Streetlight</option>
//             <option value="Water Leakage">Water Leakage</option>
//             <option value="Road Damage">Road Damage</option>
//             <option value="Drainage">Drainage Problem</option>
//             <option value="Other">Other</option>
//           </select>

//           <label>Description</label>

//           <textarea
//             placeholder="Describe the problem and its impact..."
//             value={description}
//             onChange={(e) => setDescription(e.target.value)}
//             maxLength={1000}
//             rows={5}
//             required
//           />

//           <label>Upload Photographs</label>

//           <input
//             type="file"
//             accept="image/jpeg,image/png,image/webp"
//             multiple
//             onChange={handleImages}
//           />

//           <small>
//             Maximum 5 photographs, 5 MB each.
//           </small>

//           <div className="image-preview">
//             {previews.map((url, index) => (
//               <img
//                 key={index}
//                 src={url}
//                 alt={`Issue ${index + 1}`}
//               />
//             ))}
//           </div>

//           <label>Issue Location</label>

//           <button
//             type="button"
//             className="location-button"
//             onClick={getLocation}
//             disabled={locationLoading}
//           >
//             {locationLoading
//               ? "Getting location..."
//               : "Get My Current Location"}
//           </button>

//           {location && (
//             <div className="location-info">
//               <p>GPS location captured successfully!</p>

//               <p>
//                 Latitude: {location.latitude.toFixed(6)}
//               </p>

//               <p>
//                 Longitude: {location.longitude.toFixed(6)}
//               </p>

//               <p>
//                 Accuracy: approximately{" "}
//                 {Math.round(location.accuracy)} metres
//               </p>
//             </div>
//           )}

//           <button
//             type="submit"
//             disabled={submitting || locationLoading}
//           >
//             {submitting
//               ? "Submitting Complaint..."
//               : "Submit Complaint"}
//           </button>

//         </form>
//       </div>
//     </div>
//   );
// }

// export default ReportIssue;


import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Construction,
  Trash2,
  Lightbulb,
  Droplets,
  Route,
  Waves,
  CircleHelp,
  MapPin,
  Upload,
  Search,
  Loader2,
  CheckCircle,
  AlertCircle,
  ImagePlus,
  X
} from "lucide-react";

import {
  MapContainer,
  TileLayer,
  CircleMarker,
  Popup,
  useMap,
  useMapEvents
} from "react-leaflet";

import "leaflet/dist/leaflet.css";
import API from "../services/api";

// Categories must match the backend Complaint model.
const categories = [
  {
    name: "Pothole",
    value: "Pothole",
    icon: Construction
  },
  {
    name: "Garbage",
    value: "Garbage",
    icon: Trash2
  },
  {
    name: "Streetlight",
    value: "Streetlight",
    icon: Lightbulb
  },
  {
    name: "Water Leakage",
    value: "Water Leakage",
    icon: Droplets
  },
  {
    name: "Road Damage",
    value: "Road Damage",
    icon: Route
  },
  {
    name: "Drainage",
    value: "Drainage",
    icon: Waves
  },
  {
    name: "Other",
    value: "Other",
    icon: CircleHelp
  }
];

// Handles clicks on the map.
function MapClickHandler({ onLocationChange }) {
  useMapEvents({
    click(event) {
      onLocationChange({
        lat: event.latlng.lat,
        lng: event.latlng.lng
      });
    }
  });

  return null;
}

// Moves the map when the selected location changes.
function MapController({ location }) {
  const map = useMap();

  useEffect(() => {
    if (location) {
      map.flyTo([location.lat, location.lng], 16, {
        duration: 1
      });
    }
  }, [location, map]);

  return null;
}

function ReportIssue() {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [images, setImages] = useState([]);
  const [previews, setPreviews] = useState([]);

  const [pincode, setPincode] = useState("");

  const [location, setLocation] = useState(null);

  const [loading, setLoading] = useState(false);
  const [searching, setSearching] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [aiResult, setAiResult] = useState(null);

  // Get the user's current GPS location.
  useEffect(() => {
    if (!navigator.geolocation) {
      setError("Your browser does not support GPS location.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude
        });
      },
      () => {
        setError(
          "Unable to get your location. Please select a location on the map."
        );
      },
      {
        enableHighAccuracy: true,
        timeout: 15000
      }
    );
  }, []);

  // Generate image previews.
  useEffect(() => {
    const urls = images.map((file) => URL.createObjectURL(file));

    setPreviews(urls);

    return () => {
      urls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [images]);

  // Handle image selection.
  const handleImageChange = (event) => {
    const selectedFiles = Array.from(event.target.files || []);

    if (selectedFiles.length > 5) {
      setError("You can upload a maximum of 5 images.");
      event.target.value = "";
      return;
    }

    const invalidFile = selectedFiles.find(
      (file) =>
        !["image/jpeg", "image/png", "image/webp"].includes(file.type) ||
        file.size > 5 * 1024 * 1024
    );

    if (invalidFile) {
      setError(
        "Only JPG, PNG and WEBP images up to 5 MB each are allowed."
      );
      event.target.value = "";
      return;
    }

    setError("");
    setImages(selectedFiles);
  };

  // Search a location using its Indian PIN code.
  const handlePincodeSearch = async () => {
    if (!/^\d{6}$/.test(pincode)) {
      setError("Please enter a valid 6-digit PIN code.");
      return;
    }

    try {
      setError("");
      setSearching(true);

      const url =
        `https://nominatim.openstreetmap.org/search?format=jsonv2` +
        `&postalcode=${encodeURIComponent(pincode)}` +
        `&country=India&limit=1`;

      const response = await fetch(url);
      const results = await response.json();

      if (!results.length) {
        setError("Location not found. Try another PIN code.");
        return;
      }

      setLocation({
        lat: Number(results[0].lat),
        lng: Number(results[0].lon)
      });
    } catch (err) {
      setError("Unable to search this PIN code. Please try again.");
    } finally {
      setSearching(false);
    }
  };

  // Submit complaint to the backend.
  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");
    setSuccess("");

    if (!title.trim()) {
      setError("Please enter a complaint title.");
      return;
    }

    if (!description.trim()) {
      setError("Please describe the issue.");
      return;
    }

    if (!category) {
      setError("Please select a complaint category.");
      return;
    }

    if (images.length === 0) {
      setError("Please upload at least one photograph.");
      return;
    }

    if (!location) {
      setError("Please select your complaint location on the map.");
      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();

      formData.append("title", title.trim());
      formData.append("description", description.trim());
      formData.append("category", category);
      formData.append("latitude", location.lat);
      formData.append("longitude", location.lng);

      images.forEach((image) => {
        formData.append("images", image);
      });

      const response = await API.post(
        "/complaints",
        formData
      );
      setAiResult(
        response.data.complaint?.aiAnalysis || null
      );
      const complaintId =
        response.data.complaint?.complaintId || "";

      setSuccess(
        complaintId
          ? `Complaint submitted successfully! Your ID is ${complaintId}`
          : "Complaint submitted successfully!"
      );

      setTitle("");
      setDescription("");
      setCategory("");
      setImages([]);
      setPreviews([]);

    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to submit complaint. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="report-page">

      {/* HEADER */}
      <header className="report-header">

        <div className="report-logo">
          <span className="logo-symbol">✳</span>
          <span className="logo-divider"></span>
          <span>CIVICTRACK</span>
        </div>

        <nav className="report-nav">
          <button
            type="button"
            onClick={() => navigate("/dashboard")}
          >
            Home
          </button>

          <button
            type="button"
            onClick={() => navigate("/map")}
          >
            Issues
          </button>

          <button
            type="button"
            className="active"
          >
            Report
          </button>
        </nav>

        <button
          type="button"
          className="report-login"
          onClick={() => navigate("/dashboard")}
        >
          Dashboard
        </button>

      </header>

      {/* MAIN CONTENT */}
      <main className="report-layout">

        {/* LEFT FORM PANEL */}
        <section className="report-form-panel">

          <form onSubmit={handleSubmit}>

            <h1 className="report-heading">
              Report an Issue
            </h1>

            <p className="report-subheading">
              Help make your community better by reporting
              infrastructure problems.
            </p>

            {/* TITLE */}
            <div className="report-field">

              <label htmlFor="report-title">
                Title
              </label>

              <input
                id="report-title"
                type="text"
                placeholder="Example: Large Pothole"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                maxLength={100}
                required
              />

            </div>

            {/* CATEGORY */}
            {/* CATEGORY */}
<div className="report-field">

  <label>
    Select issue category
  </label>

  <div className="category-grid">

    {categories.map((item) => {
      const Icon = item.icon;

      return (
        <button
          type="button"
          key={item.value}
          className={`category-card ${
            category === item.value ? "selected" : ""
          }`}
          onClick={() => setCategory(item.value)}
        >
          <Icon
            size={30}
            strokeWidth={1.8}
            aria-hidden="true"
          />

          <span>{item.name}</span>
        </button>
      );
    })}

  </div>
</div>

            {/* DESCRIPTION */}
            <div className="report-field">

              <label htmlFor="report-description">
                Description
              </label>

              <textarea
                id="report-description"
                placeholder="Describe the issue and its exact condition..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                maxLength={1000}
                rows={3}
                required
              />

            </div>

            {/* IMAGE UPLOAD */}
            <div className="report-field">

              <label>
                <ImagePlus size={17} />
                Upload images
              </label>

              <label className="upload-box">

                <Upload size={22} />

                <span>
                  Click to upload photographs
                </span>

                <small>
                  JPG, PNG or WEBP · Maximum 5 images · 5 MB each
                </small>

                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  multiple
                  onChange={handleImageChange}
                  hidden
                />

              </label>

              {/* IMAGE PREVIEWS */}
              {previews.length > 0 && (
                <div className="preview-grid">

                  {previews.map((preview, index) => (
                    <div className="preview-item" key={preview}>

                      <img
                        src={preview}
                        alt={`Complaint preview ${index + 1}`}
                      />

                      <button
                        type="button"
                        onClick={() => {
                          setImages((previous) =>
                            previous.filter((_, i) => i !== index)
                          );
                        }}
                        aria-label="Remove image"
                      >
                        <X size={15} />
                      </button>

                    </div>
                  ))}

                </div>
              )}

            </div>

            {/* PINCODE SEARCH */}
            <div className="report-field">

              <label htmlFor="report-pincode">
                Search location using PIN code
              </label>

              <div className="pincode-row">

                <input
                  id="report-pincode"
                  type="text"
                  placeholder="Enter 6-digit PIN code"
                  value={pincode}
                  onChange={(e) =>
                    setPincode(e.target.value.replace(/\D/g, "").slice(0, 6))
                  }
                  maxLength={6}
                />

                <button
                  type="button"
                  className="pincode-button"
                  onClick={handlePincodeSearch}
                  disabled={searching}
                >
                  {searching ? (
                    <Loader2 className="spin" size={18} />
                  ) : (
                    <>
                      <Search size={17} />
                      Go
                    </>
                  )}
                </button>

              </div>

            </div>

            {/* GPS COORDINATES */}
            <div className="coordinates-row">

              <div>
                <span>Latitude</span>
                <strong>
                  {location ? location.lat.toFixed(6) : "Not selected"}
                </strong>
              </div>

              <div>
                <span>Longitude</span>
                <strong>
                  {location ? location.lng.toFixed(6) : "Not selected"}
                </strong>
              </div>

            </div>

            <p className="location-hint">
              <MapPin size={15} />
              Click anywhere on the map to select the complaint location.
            </p>

            {/* ERROR AND SUCCESS */}
            {error && (
              <div className="report-alert error-alert">
                <AlertCircle size={18} />
                {error}
              </div>
            )}

            {success && (
              <div className="report-alert success-alert">
                <CheckCircle size={18} />
                {success}
              </div>
            )}

            {aiResult && (
  <div className="ai-result-panel">
    <div className="ai-result-heading">
      <CheckCircle size={20} />
      <strong>AI Image Analysis</strong>
    </div>

    <p>
      Predicted issue:{" "}
      <strong>{aiResult.predictedCategory}</strong>
    </p>

    <p>
      Similarity score:{" "}
      <strong>
        {(aiResult.confidence * 100).toFixed(2)}%
      </strong>
    </p>

    <small>
      {aiResult.suggestion}
    </small>

    <small>
      AI-generated suggestion. Your selected complaint category
      remains unchanged.
    </small>
  </div>
)}

            {/* SUBMIT */}
            <button
              type="submit"
              className="report-submit"
              disabled={loading}
            >
              {loading ? (
                <>
                  <Loader2 className="spin" size={19} />
                  Submitting...
                </>
              ) : (
                "Submit Complaint"
              )}
            </button>

          </form>

        </section>

        {/* RIGHT MAP PANEL */}
        <section className="report-map-panel">

          <div className="map-top-label">
            <MapPin size={17} />
            Select complaint location
          </div>

          <MapContainer
            center={[20.5937, 78.9629]}
            zoom={5}
            scrollWheelZoom={true}
            className="report-leaflet-map"
          >

            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            <MapClickHandler
              onLocationChange={setLocation}
            />

            <MapController location={location} />

            {location && (
              <CircleMarker
                center={[location.lat, location.lng]}
                radius={11}
                pathOptions={{
                  color: "#ffffff",
                  weight: 3,
                  fillColor: "#1687e8",
                  fillOpacity: 1
                }}
              >
                <Popup>
                  <strong>Complaint location</strong>
                  <br />
                  {location.lat.toFixed(6)}, {location.lng.toFixed(6)}
                </Popup>
              </CircleMarker>
            )}

          </MapContainer>

          <div className="map-bottom-note">
            <MapPin size={15} />
            {location
              ? "Location selected. You can click the map to change it."
              : "Getting your location... You can also click the map."}
          </div>

        </section>

      </main>

    </div>
  );
}

export default ReportIssue;
