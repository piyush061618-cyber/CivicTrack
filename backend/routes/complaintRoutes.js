// const express = require("express");
// const router = express.Router();

// const {
//   createComplaint,
//   getMyComplaints,
//   getComplaintById,
//   getPublicComplaints
// } = require("../controllers/complaintController");

// const { protect } = require("../middleware/authMiddleware");
// const upload = require("../middleware/uploadMiddleware");

// // Public route: must come BEFORE router.use(protect)
// router.get("/map", getPublicComplaints);

// // All routes below require authentication
// router.use(protect);

// router.post("/", upload.array("images", 5), createComplaint);

// router.get("/my", getMyComplaints);

// router.get("/:complaintId", getComplaintById);

// module.exports = router;

const express = require("express");
const router = express.Router();

const {
  createComplaint,
  getMyComplaints,
  getComplaintById,
  getPublicComplaints,
  getAllComplaints,
  updateComplaintStatus,
  updateMyComplaint,
  deleteMyComplaint
} = require("../controllers/complaintController");

const { protect } = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");
const { getAllClusters } = require("../controllers/complaintController");
// Admin-only middleware
const adminOnly = (req, res, next) => {
  if (!req.user || req.user.role !== "admin") {
    return res.status(403).json({
      message: "Access denied. Admin only."
    });
  }

  next();
};

// Public map route
router.get("/map", getPublicComplaints);
router.get("/clusters", getAllClusters);
// All routes below require authentication
router.use(protect);

router.patch("/:complaintId", updateMyComplaint);

router.delete("/:complaintId", deleteMyComplaint);
// Admin routes
router.get("/admin/all", adminOnly, getAllComplaints);

router.patch(
  "/admin/:complaintId/status",
  adminOnly,
  updateComplaintStatus
);

// Citizen routes
router.post("/", upload.array("images", 5), createComplaint);

router.get("/my", getMyComplaints);

router.get("/:complaintId", getComplaintById);

module.exports = router;