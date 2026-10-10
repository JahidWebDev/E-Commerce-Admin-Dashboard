
const cloudinary = require("cloudinary").v2;
const fs = require('fs');
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const uploadImage = async (filename) => {
  try {
    const result = await cloudinary.uploader.upload(filename);
    fs.unlinkSync(filename)
  
    return {
      url: result.secure_url,
      public_id: result.public_id,
    };
  } catch (error) {
    console.error("Cloudinary upload failed:", error);
    throw error;
  }
};

module.exports = uploadImage;
