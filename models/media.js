const mongoose = require("mongoose");

const MediaSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: String,
    youtubeId: { type: String, required: true },
    thumbnail: String,

    category: {
      type: String,
      enum: [
        "exam_guidance",
        "counseling_tips",
        "college_walkthrough",
        "career_advice",
        "success_stories",
      ],
      required: true,
    },

    tags: [String],
    duration: Number,

    stats: {
      views: { type: Number, default: 0 },
      likes: Number,
      comments: Number,
    },

    meta: {
      publishedAt: Date,
      channel: String,
      language: { type: String, default: "Hindi" },
    },

    status: { type: String, enum: ["active", "inactive"], default: "active" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("media", MediaSchema);
