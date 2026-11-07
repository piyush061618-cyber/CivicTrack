
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const complaintRoutes = require("./routes/complaintRoutes");
const app = express();

app.use(cors({
  origin: process.env.CLIENT_URL || "http://localhost:5173"
}));

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "CivicTrack API is running!"
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/complaints", complaintRoutes);

// Handle image upload and server errors
app.use((err, req, res, next) => {
  const multer = require("multer");

  if (err instanceof multer.MulterError) {
    return res.status(400).json({
      message:
        err.code === "LIMIT_FILE_SIZE"
          ? "Each image must be under 5 MB."
          : "Maximum 5 images are allowed."
    });
  }

  if (err.message === "Only JPG, PNG and WEBP images are allowed") {
    return res.status(400).json({
      message: err.message
    });
  }

  console.error(err);

  res.status(500).json({
    message: "Something went wrong on the server."
  });
});

const startServer = async () => {
  try {
    await connectDB();

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();
