
const uploadImage = require("../middleware/cloudinary");
const Product = require("../models/productSchema");

async function createProductController(req, res) {
  try {
    const {
      name,
      price,
      description,
      category,
      subCategory,
      color,
      ram,
      size,
      stores,
    } = req.body;

    // Check whether a file was received
    if (!req.file) {
      return res.status(400).json({
        message: "Image file is required",
      });
    }

    console.log("Uploaded file:", req.file);

    // Upload image to Cloudinary
    const imgUrl = await uploadImage(req.file.path);

    console.log("Cloudinary URL:", imgUrl.url);

    if (!imgUrl || !imgUrl.url) {
      return res.status(500).json({
        message: "Cloudinary image URL not received",
      });
    }

    const product = new Product({
      name,
      price,
      description,
      image: imgUrl.url,
      category,
      subCategory,
      color,
      ram,
      size,
      stores,
    });

    await product.save();

    return res.status(201).json({
      message: "Product created successfully",
      product,
    });
  } catch (error) {
    console.error("Create product error:", error);

    return res.status(500).json({
      message: "Product creation failed",
      error: error.message,
    });
  }
}

module.exports = createProductController;
