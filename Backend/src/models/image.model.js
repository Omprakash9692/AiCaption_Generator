const mongoose = require("mongoose");

const imageSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  imageUrl: {
    type: String,
    required: true
  },
  caption:{
    type:String
  }
}, { timestamps: true });

module.exports = mongoose.model("Image", imageSchema);
