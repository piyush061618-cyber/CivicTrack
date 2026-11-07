
const mongoose = require("mongoose");
const crypto = require("crypto");

// Status history schema
const statusHistorySchema = new mongoose.Schema(
  {
    status: {
      type: String,
      enum: [
        "Pending",
        "Under Review",
        "In Progress",
        "Resolved",
        "Rejected"
      ],
      required: true
    },

    message: {
      type: String,
      default: ""
    },

    updatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null
    },

    updatedAt: {
      type: Date,
      default: Date.now
    }
  },
  { _id: false }
);

const complaintSchema = new mongoose.Schema(
  {
    complaintId: {
      type: String,
      unique: true,
      default: () =>
        `CT-${crypto.randomBytes(5).toString("hex").toUpperCase()}`
    },

    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    clusterId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "ComplaintCluster",
      default: null
    },

    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100
    },

    description: {
      type: String,
      required: true,
      trim: true,
      maxlength: 1000
    },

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

    images: [
      {
        url: String,
        publicId: String
      }
    ],

    aiAnalysis: {
      predictedCategory: {
        type: String,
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

      confidence: {
        type: Number,
        min: 0,
        max: 1
      },

      suggestion: {
        type: String
      },

      analyzedAt: {
        type: Date
      }
    },

    location: {
      type: {
        type: String,
        enum: ["Point"],
        default: "Point"
      },
      coordinates: {
        type: [Number],
        required: true
      }
    },

    status: {
      type: String,
      enum: [
        "Pending",
        "Under Review",
        "In Progress",
        "Resolved",
        "Rejected"
      ],
      default: "Pending"
    },

    // Complete complaint status history
    statusHistory: {
      type: [statusHistorySchema],
      default: []
    }
  },
  {
    timestamps: true
  }
);

complaintSchema.index({ location: "2dsphere" });
complaintSchema.index({ user: 1, createdAt: -1 });

module.exports = mongoose.model("Complaint", complaintSchema);
