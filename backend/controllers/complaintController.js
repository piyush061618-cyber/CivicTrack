
const Complaint = require("../models/Complaint");
const cloudinary = require("../config/cloudinary");
const {
  classifyComplaintImage,
  compareComplaints
} = require("../services/aiServices");

const ComplaintCluster = require("../models/ComplaintCluster");

// ==========================================
// UPLOAD IMAGE TO CLOUDINARY
// ==========================================

const uploadImage = (file) => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: "civictrack/complaints",
        resource_type: "image"
      },
      (error, result) => {
        if (error) return reject(error);
        resolve(result);
      }
    );

    stream.end(file.buffer);
  });
};

// ==========================================
// CREATE COMPLAINT
// ==========================================

// Normalize text before comparing complaints
const normalizeText = (text = "") => {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter(word => word.length > 2);
};

// Calculate similarity between two complaint descriptions
const calculateSimilarity = (text1, text2) => {
  const words1 = new Set(normalizeText(text1));
  const words2 = new Set(normalizeText(text2));

  if (words1.size === 0 || words2.size === 0) {
    return 0;
  }

  const commonWords = [...words1].filter(word =>
    words2.has(word)
  );

  const totalWords = new Set([...words1, ...words2]);

  return commonWords.length / totalWords.size;
};

// Determine cluster report volume
const getReportVolumeLevel = (count) => {
  if (count >= 6) return "High";
  if (count >= 3) return "Medium";
  return "Low";
};

// const createComplaint = async (req, res) => {
//   const uploadedImages = [];

//   try {
//     const {
//       title,
//       description,
//       category,
//       latitude,
//       longitude
//     } = req.body;

//     // Validate required fields
//     if (
//       typeof title !== "string" ||
//       !title.trim() ||
//       typeof description !== "string" ||
//       !description.trim() ||
//       !category
//     ) {
//       return res.status(400).json({
//         message: "Title, description and category are required."
//       });
//     }

//     // Validate GPS coordinates
//     if (
//       typeof latitude === "undefined" ||
//       typeof longitude === "undefined" ||
//       latitude === "" ||
//       longitude === ""
//     ) {
//       return res.status(400).json({
//         message: "GPS location is required."
//       });
//     }

//     const lat = Number(latitude);
//     const lng = Number(longitude);

//     if (
//       !Number.isFinite(lat) ||
//       !Number.isFinite(lng) ||
//       lat < -90 ||
//       lat > 90 ||
//       lng < -180 ||
//       lng > 180
//     ) {
//       return res.status(400).json({
//         message: "Invalid GPS coordinates."
//       });
//     }

//     // Validate text lengths
//     if (
//       title.trim().length > 100 ||
//       description.trim().length > 1000
//     ) {
//       return res.status(400).json({
//         message: "Title or description is too long."
//       });
//     }

//     // Validate category
//     const allowedCategories = [
//       "Pothole",
//       "Garbage",
//       "Streetlight",
//       "Water Leakage",
//       "Road Damage",
//       "Drainage",
//       "Other"
//     ];

//     if (!allowedCategories.includes(category)) {
//       return res.status(400).json({
//         message: "Invalid complaint category."
//       });
//     }

//     // Validate uploaded photographs
//     if (!req.files || req.files.length === 0) {
//       return res.status(400).json({
//         message: "Please upload at least one photograph."
//       });
//     }

//     // Upload images to Cloudinary
//     for (const file of req.files) {
//       const result = await uploadImage(file);

//       uploadedImages.push({
//         url: result.secure_url,
//         publicId: result.public_id
//       });
//     }

//     // AI IMAGE CLASSIFICATION
//     // Classify the first uploaded image
//     let aiAnalysis = null;

//     if (req.files.length > 0) {
//       aiAnalysis = await classifyComplaintImage(
//         req.files[0].buffer,
//         req.files[0].originalname,
//         req.files[0].mimetype
//       );
//     }

//     // SAVE COMPLAINT IN MONGODB
//     const complaint = await Complaint.create({
//       user: req.user._id,
//       title: title.trim(),
//       description: description.trim(),
//       category,
//       images: uploadedImages,

//       // Store AI prediction separately
//       aiAnalysis: aiAnalysis
//         ? {
//             predictedCategory: aiAnalysis.predictedCategory,
//             confidence: aiAnalysis.confidence,
//             suggestion: aiAnalysis.suggestion,
//             analyzedAt: new Date()
//           }
//         : undefined,

//       location: {
//         type: "Point",
//         coordinates: [lng, lat]
//       }
//     });

//     return res.status(201).json({
//       message: "Complaint submitted successfully.",
//       complaint: {
//         id: complaint._id,
//         complaintId: complaint.complaintId,
//         title: complaint.title,
//         description: complaint.description,
//         category: complaint.category,
//         aiAnalysis: complaint.aiAnalysis,
//         status: complaint.status,
//         images: complaint.images,
//         location: complaint.location,
//         createdAt: complaint.createdAt
//       }
//     });

//   } catch (error) {
//     // Delete uploaded images if complaint saving fails
//     await Promise.all(
//       uploadedImages.map((img) =>
//         cloudinary.uploader
//           .destroy(img.publicId)
//           .catch(() => null)
//       )
//     );

//     console.error("Complaint creation error:", error);

//     return res.status(500).json({
//       message: "Unable to submit complaint. Please try again."
//     });
//   }
// };


// ==========================================
// GET PUBLIC COMPLAINTS FOR MAP
// ==========================================
const createComplaint = async (req, res) => {
  const uploadedImages = [];

  let createdComplaint = null;
  let updatedClusterId = null;
  let createdClusterId = null;

  try {
    const {
      title,
      description,
      category,
      latitude,
      longitude
    } = req.body;

    // 1. Validate required fields
    if (
      typeof title !== "string" ||
      !title.trim() ||
      typeof description !== "string" ||
      !description.trim() ||
      !category
    ) {
      return res.status(400).json({
        message: "Title, description and category are required."
      });
    }

    // 2. Validate GPS coordinates
    if (
      typeof latitude === "undefined" ||
      typeof longitude === "undefined" ||
      latitude === "" ||
      longitude === ""
    ) {
      return res.status(400).json({
        message: "GPS location is required."
      });
    }

    const lat = Number(latitude);
    const lng = Number(longitude);

    if (
      !Number.isFinite(lat) ||
      !Number.isFinite(lng) ||
      lat < -90 ||
      lat > 90 ||
      lng < -180 ||
      lng > 180
    ) {
      return res.status(400).json({
        message: "Invalid GPS coordinates."
      });
    }

    // 3. Validate text lengths
    if (
      title.trim().length > 100 ||
      description.trim().length > 1000
    ) {
      return res.status(400).json({
        message: "Title or description is too long."
      });
    }

    // 4. Validate category
    const allowedCategories = [
      "Pothole",
      "Garbage",
      "Streetlight",
      "Water Leakage",
      "Road Damage",
      "Drainage",
      "Other"
    ];

    if (!allowedCategories.includes(category)) {
      return res.status(400).json({
        message: "Invalid complaint category."
      });
    }

    // 5. Validate uploaded photographs
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({
        message: "Please upload at least one photograph."
      });
    }

    // 6. Upload images to Cloudinary
    for (const file of req.files) {
      const result = await uploadImage(file);

      uploadedImages.push({
        url: result.secure_url,
        publicId: result.public_id
      });
    }

    // 7. AI image classification
    let aiAnalysis = null;

    if (req.files.length > 0) {
      aiAnalysis = await classifyComplaintImage(
        req.files[0].buffer,
        req.files[0].originalname,
        req.files[0].mimetype
      );
    }

    // 8. Create an independent complaint record
    const complaint = await Complaint.create({
      user: req.user._id,
      statusHistory: [
  {
    status: "Pending",
    message: "Your complaint has been successfully submitted.",
    updatedBy: req.user._id,
    updatedAt: new Date()
  }
], 

      title: title.trim(),
      description: description.trim(),
      category,
      images: uploadedImages,

      aiAnalysis: aiAnalysis
        ? {
            predictedCategory: aiAnalysis.predictedCategory,
            confidence: aiAnalysis.confidence,
            suggestion: aiAnalysis.suggestion,
            analyzedAt: new Date()
          }
        : undefined,

      location: {
        type: "Point",
        coordinates: [lng, lat]
      }
    });

    createdComplaint = complaint;

    // 9. Search for nearby clusters of the same category
    // Maximum matching distance: 30 metres
    const nearbyClusters = await ComplaintCluster.find({
      category,
      location: {
        $near: {
          $geometry: {
            type: "Point",
            coordinates: [lng, lat]
          },
          $maxDistance: 30
        }
      }
    }).populate("complaints", "title description user");

    // 10. Find a cluster with similar complaint text
    
    // 10. Find a cluster using AI semantic similarity
    const newComplaintText =
      `${complaint.title} ${complaint.description}`;

    let matchingCluster = null;

    for (const cluster of nearbyClusters) {
      let bestSemanticSimilarity = 0;
      let bestTextSimilarity = calculateSimilarity(
        newComplaintText,
        cluster.title
      );

      let aiComparisonSucceeded = false;

      // Compare against existing individual complaints
      for (const existingComplaint of cluster.complaints) {
        const existingText =
          `${existingComplaint.title} ${existingComplaint.description}`;

        // Traditional text similarity
        const textSimilarity = calculateSimilarity(
          newComplaintText,
          existingText
        );

        bestTextSimilarity = Math.max(
          bestTextSimilarity,
          textSimilarity
        );

        // AI semantic comparison
        const aiResult = await compareComplaints(
          complaint.title,
          complaint.description,
          existingComplaint.title,
          existingComplaint.description
        );

        if (
          aiResult &&
          typeof aiResult.similarity === "number"
        ) {
          aiComparisonSucceeded = true;

          bestSemanticSimilarity = Math.max(
            bestSemanticSimilarity,
            aiResult.similarity
          );
        }
      }

      // If the cluster has no populated complaints,
      // compare against its representative title.
      if (cluster.complaints.length === 0) {
        const aiResult = await compareComplaints(
          complaint.title,
          complaint.description,
          cluster.title,
          ""
        );

        if (
          aiResult &&
          typeof aiResult.similarity === "number"
        ) {
          aiComparisonSucceeded = true;

          bestSemanticSimilarity = Math.max(
            bestSemanticSimilarity,
            aiResult.similarity
          );
        }
      }

      // AI threshold: 0.70
      const isSemanticMatch =
        bestSemanticSimilarity >= 0.70;

      // Use traditional similarity only when AI is unavailable.
      const isTraditionalMatch =
        !aiComparisonSucceeded &&
        bestTextSimilarity >= 0.20;

      console.log("Duplicate detection result:", {
        clusterId: cluster._id,
        semanticSimilarity: bestSemanticSimilarity,
        textSimilarity: bestTextSimilarity,
        aiComparisonSucceeded,
        isSemanticMatch,
        isTraditionalMatch
      });

      if (isSemanticMatch || isTraditionalMatch) {
        matchingCluster = cluster;
        break;
      }
    }


    // 11. Add complaint to an existing cluster
    if (matchingCluster) {
      matchingCluster.complaints.push(complaint._id);

      matchingCluster.reportCount =
        matchingCluster.complaints.length;

      matchingCluster.reportVolumeLevel =
        getReportVolumeLevel(matchingCluster.reportCount);

      await matchingCluster.save();

      updatedClusterId = matchingCluster._id;

      // Link the individual complaint to its cluster
      complaint.clusterId = matchingCluster._id;
      await complaint.save();

      // Calculate unique citizens using actual complaint records
      const uniqueCitizens = await Complaint.distinct(
        "user",
        {
          _id: { $in: matchingCluster.complaints }
        }
      );

      matchingCluster.uniqueCitizenCount =
        uniqueCitizens.length;

      await matchingCluster.save();

    } else {
      // 12. Create a new cluster if no match exists
      const newCluster = await ComplaintCluster.create({
        category,
        title: complaint.title,

        location: {
          type: "Point",
          coordinates: [lng, lat]
        },

        complaints: [complaint._id],
        reportCount: 1,
        uniqueCitizenCount: 1,
        reportVolumeLevel: "Low"
      });

      createdClusterId = newCluster._id;

      // Link the complaint to the newly created cluster
      complaint.clusterId = newCluster._id;
      await complaint.save();
    }

    // 13. Return successful response
    return res.status(201).json({
      message: "Complaint submitted successfully.",

      complaint: {
        id: complaint._id,
        complaintId: complaint.complaintId,
        title: complaint.title,
        description: complaint.description,
        category: complaint.category,
        aiAnalysis: complaint.aiAnalysis,
        status: complaint.status,
        images: complaint.images,
        location: complaint.location,
        clusterId: complaint.clusterId,
        createdAt: complaint.createdAt
      },

      clustering: {
        grouped: Boolean(matchingCluster),
        clusterId: complaint.clusterId,
        reportCount: matchingCluster
          ? matchingCluster.reportCount
          : 1,
        reportVolumeLevel: matchingCluster
          ? matchingCluster.reportVolumeLevel
          : "Low"
      }
    });

  } catch (error) {
    console.error("Complaint creation error:", error);

    // 14. Roll back cluster changes if something fails
    try {
      if (createdClusterId) {
        await ComplaintCluster.findByIdAndDelete(
          createdClusterId
        );
      } else if (updatedClusterId && createdComplaint) {
        const cluster = await ComplaintCluster.findById(
          updatedClusterId
        );

        if (cluster) {
          cluster.complaints = cluster.complaints.filter(
            id => id.toString() !== createdComplaint._id.toString()
          );

          cluster.reportCount = cluster.complaints.length;

          cluster.reportVolumeLevel =
            getReportVolumeLevel(cluster.reportCount);

          if (cluster.reportCount === 0) {
            await ComplaintCluster.findByIdAndDelete(
              updatedClusterId
            );
          } else {
            const uniqueCitizens = await Complaint.distinct(
              "user",
              {
                _id: { $in: cluster.complaints }
              }
            );

            cluster.uniqueCitizenCount =
              uniqueCitizens.length;

            await cluster.save();
          }
        }
      }

      if (createdComplaint) {
        await Complaint.findByIdAndDelete(
          createdComplaint._id
        );
      }
    } catch (cleanupError) {
      console.error("Clustering rollback error:", cleanupError);
    }

    // 15. Remove uploaded Cloudinary images
    await Promise.all(
      uploadedImages.map(img =>
        cloudinary.uploader
          .destroy(img.publicId)
          .catch(() => null)
      )
    );

    return res.status(500).json({
      message: "Unable to submit complaint. Please try again."
    });
  }
};
const getPublicComplaints = async (req, res) => {
  try {
    const complaints = await Complaint.find({})
      .select(
        "complaintId title description category images location status createdAt"
      )
      .sort({ createdAt: -1 })
      .limit(500)
      .lean();

    return res.status(200).json({
      success: true,
      count: complaints.length,
      complaints
    });

  } catch (error) {
    console.error("Public map error:", error);

    return res.status(500).json({
      message: "Unable to fetch map complaints."
    });
  }
};

// GET ALL COMPLAINT CLUSTERS
const getAllClusters = async (req, res) => {
  try {
    const clusters = await ComplaintCluster.find()
      .populate({
        path: "complaints",
        select: "complaintId title description category images status user createdAt",
        populate: {
          path: "user",
          select: "name email"
        }
      })
      .sort({ reportCount: -1 });

    return res.status(200).json({
      success: true,
      count: clusters.length,
      clusters
    });

  } catch (error) {
    console.error("Get clusters error:", error);

    return res.status(500).json({
      message: "Unable to fetch complaint clusters."
    });
  }
};


// ==========================================
// GET MY COMPLAINTS
// ==========================================


const getMyComplaints = async (req, res) => {
  try {
    const complaints = await Complaint.find({
      user: req.user._id
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      count: complaints.length,
      complaints
    });

  } catch (error) {
    console.error("Get my complaints error:", error);

    return res.status(500).json({
      message: "Unable to fetch complaints."
    });
  }
};

// ==========================================
// GET SINGLE COMPLAINT
// ==========================================

const getComplaintById = async (req, res) => {
  try {
    const complaint = await Complaint.findOne({
      complaintId: req.params.complaintId,
      user: req.user._id
    });

    if (!complaint) {
      return res.status(404).json({
        message: "Complaint not found."
      });
    }

    return res.status(200).json({
      complaint
    });

  } catch (error) {
    console.error("Get complaint error:", error);

    return res.status(500).json({
      message: "Unable to fetch complaint."
    });
  }
};

// ==========================================
// ADMIN: GET ALL COMPLAINTS
// ==========================================

const getAllComplaints = async (req, res) => {
  try {
    const complaints = await Complaint.find({})
      .populate("user", "name email")
      .sort({ createdAt: -1 })
      .lean();

    return res.status(200).json({
      success: true,
      count: complaints.length,
      complaints
    });

  } catch (error) {
    console.error("Admin get complaints error:", error);

    return res.status(500).json({
      message: "Unable to fetch all complaints."
    });
  }
};

// ==========================================
// ADMIN: UPDATE COMPLAINT STATUS
// ==========================================


const updateComplaintStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const allowedStatuses = [
      "Pending",
      "Under Review",
      "In Progress",
      "Resolved",
      "Rejected"
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        message: "Invalid complaint status."
      });
    }

    // Find the individual complaint
    const complaint = await Complaint.findOne({
      complaintId: req.params.complaintId
    });

    if (!complaint) {
      return res.status(404).json({
        message: "Complaint not found."
      });
    }

    // Avoid creating duplicate history entries
    if (complaint.status === status) {
      return res.status(200).json({
        success: true,
        message: "Complaint already has this status.",
        complaint
      });
    }

    // Update current complaint status
    complaint.status = status;

    // Record the status change in history
    const statusMessages = {
      "Pending": "Your complaint is pending review.",
      "Under Review": "The administration is reviewing your complaint.",
      "In Progress": "Action has been initiated on your complaint.",
      "Resolved": "Your complaint has been marked as resolved.",
      "Rejected": "Your complaint has been rejected by the administration."
    };

    complaint.statusHistory.push({
      status,
      message: statusMessages[status],
      updatedBy: req.user?._id || null,
      updatedAt: new Date()
    });

    // Save both status and history
    await complaint.save();

    // Populate citizen and administrator information
    await complaint.populate("user", "name email");
    await complaint.populate("statusHistory.updatedBy", "name");

    return res.status(200).json({
      success: true,
      message: "Complaint status updated successfully.",
      complaint
    });

  } catch (error) {
    console.error("Admin update status error:", error);

    return res.status(500).json({
      message: "Unable to update complaint status."
    });
  }
};


// ==========================================
// UPDATE MY COMPLAINT
// ==========================================

const updateMyComplaint = async (req, res) => {
  try {
    const { title, description, category } = req.body;

    const complaint = await Complaint.findOne({
      complaintId: req.params.complaintId,
      user: req.user._id
    });

    if (!complaint) {
      return res.status(404).json({
        message: "Complaint not found."
      });
    }

    if (complaint.status !== "Pending") {
      return res.status(403).json({
        message: "Only pending complaints can be edited."
      });
    }

    const allowedCategories = [
      "Pothole",
      "Garbage",
      "Streetlight",
      "Water Leakage",
      "Road Damage",
      "Drainage",
      "Other"
    ];

    if (
      typeof title !== "string" ||
      !title.trim() ||
      title.trim().length > 100
    ) {
      return res.status(400).json({
        message: "Title is required and must be at most 100 characters."
      });
    }

    if (
      typeof description !== "string" ||
      !description.trim() ||
      description.trim().length > 1000
    ) {
      return res.status(400).json({
        message: "Description is required and must be at most 1000 characters."
      });
    }

    if (!allowedCategories.includes(category)) {
      return res.status(400).json({
        message: "Invalid complaint category."
      });
    }

    complaint.title = title.trim();
    complaint.description = description.trim();
    complaint.category = category;

    await complaint.save();

    return res.status(200).json({
      message: "Complaint updated successfully.",
      complaint
    });

  } catch (error) {
    console.error("Update complaint error:", error);

    return res.status(500).json({
      message: "Unable to update complaint."
    });
  }
};


// ==========================================
// DELETE MY COMPLAINT
// ==========================================

const deleteMyComplaint = async (req, res) => {
  try {
    const complaint = await Complaint.findOne({
      complaintId: req.params.complaintId,
      user: req.user._id
    });

    if (!complaint) {
      return res.status(404).json({
        message: "Complaint not found."
      });
    }

    if (complaint.status !== "Pending") {
      return res.status(403).json({
        message: "Only pending complaints can be deleted."
      });
    }

    // Remove the MongoDB record first.
    await Complaint.deleteOne({ _id: complaint._id });

    // Then remove associated Cloudinary images.
    const imageResults = await Promise.allSettled(
      (complaint.images || [])
        .filter(image => image.publicId)
        .map(image =>
          cloudinary.uploader.destroy(image.publicId)
        )
    );

    imageResults.forEach((result) => {
      if (result.status === "rejected") {
        console.error(
          "Cloudinary image deletion failed:",
          result.reason
        );
      }
    });

    return res.status(200).json({
      message: "Complaint deleted successfully."
    });

  } catch (error) {
    console.error("Delete complaint error:", error);

    return res.status(500).json({
      message: "Unable to delete complaint."
    });
  }
};

// ==========================================
// EXPORT ALL CONTROLLERS
// ==========================================

module.exports = {
  createComplaint,
  getPublicComplaints,
  getMyComplaints,
  getComplaintById,
    getAllComplaints,
  updateComplaintStatus,
  updateMyComplaint,
  deleteMyComplaint,
 getAllClusters

};
