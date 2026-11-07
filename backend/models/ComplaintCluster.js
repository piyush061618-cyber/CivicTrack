
const mongoose = require("mongoose");

const complaintClusterSchema = new mongoose.Schema(
  {
    category: {
      type: String,
      required: true,
      enum: [
        "Pothole",
        "Garbage",
        "Streetlight",
        "Water Leakage",
        "Road Damage",
        "Drainage",
        "Other"
      ]
    },

    title: {
      type: String,
      required: true,
      trim: true
    },

    location: {
      type: {
        type: String,
        enum: ["Point"],
        default: "Point",
        required: true
      },

      coordinates: {
        type: [Number],
        required: true
      }
    },

    // Individual complaints linked to this cluster
    complaints: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Complaint"
      }
    ],

    // Number of individual reports
    reportCount: {
      type: Number,
      default: 0,
      min: 0
    },

    // Number of distinct citizens
    uniqueCitizenCount: {
      type: Number,
      default: 0,
      min: 0
    },

    // Report-volume classification, not physical severity
    reportVolumeLevel: {
      type: String,
      enum: ["Low", "Medium", "High"],
      default: "Low"
    }
  },
  {
    timestamps: true
  }
);

complaintClusterSchema.index({
  location: "2dsphere"
});

complaintClusterSchema.index({
  category: 1,
  reportCount: -1
});

module.exports = mongoose.model(
  "ComplaintCluster",
  complaintClusterSchema
);
