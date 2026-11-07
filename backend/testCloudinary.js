require("dotenv").config();

const cloudinary = require("./config/cloudinary");

async function test() {
  // Test API authentication
  try {
    const ping = await cloudinary.api.ping();
    console.log("API AUTHENTICATION SUCCESS:", ping);
  } catch (error) {
    console.log("API AUTHENTICATION FAILED:", error);
  }

  // Test image upload
  try {
    const result = await cloudinary.uploader.upload(
      "./test.jpg",
      {
        folder: "civictrack/test",
        resource_type: "image"
      }
    );

    console.log("IMAGE UPLOAD SUCCESS:", result.secure_url);
  } catch (error) {
    console.log("IMAGE UPLOAD FAILED:", error);
  }
}

test();