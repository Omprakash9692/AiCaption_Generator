const Image = require("../models/image.model");
const generateCaption = require("../utils/aiCaption");
const imagekit = require("../utils/imagekit");

async function createPostController(req, res) {
  try {
    const { prompt } = req.body;
    const file = req.file;

    if (!file) return res.status(400).json({ message: "No image uploaded" });

    // convert buffer to base64 for AI
    const base64Image = file.buffer.toString("base64");

    // 1️⃣ Upload to ImageKit (FAST)
    const uploadResult = await imagekit.upload({
      file: file.buffer,              // buffer upload
      fileName: Date.now() + file.originalname,
      folder: "/caption-ai"
    });

    // 2️⃣ Generate caption (AI)
    const caption = await generateCaption(base64Image, prompt);

    console.log("USER:", req.user);

    // 3️⃣ Save to DB
    const image = await Image.create({
      user: req.user._id,
      imageUrl: uploadResult.url,
      caption,
    });

    res.status(201).json({ message: "Image uploaded successfully", image });

  } catch (error) {
    console.error("IMAGEKIT ERROR:", error);
    res.status(500).json({ message: "Image upload failed", error: error.message });
  }
}

module.exports = { createPostController };
