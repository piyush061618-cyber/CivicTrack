const axios = require("axios");
const FormData = require("form-data");

const classifyComplaintImage = async (imageBuffer, filename, mimeType) => {
  try {
    const formData = new FormData();

    formData.append("file", imageBuffer, {
      filename: filename || "complaint.jpg",
      contentType: mimeType || "image/jpeg"
    });

    const response = await axios.post(
      "http://127.0.0.1:8001/classify-image",
      formData,
      {
        headers: formData.getHeaders(),
        timeout: 60000,
        maxBodyLength: Infinity
      }
    );

    return response.data.data;

  } catch (error) {
    console.error(
      "AI classification failed:",
      error.response?.data || error.message
    );

    return null;
  }
};

module.exports = {
  classifyComplaintImage
};