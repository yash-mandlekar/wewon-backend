const mongoose = require("mongoose");


const NewsSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    summary: String,
    content: { type: String, required: true },
    excerpt: String,

    category: {
      type: String,
      enum: [
        "admissions",
        "exams",
        "results",
        "counseling",
        "placements",
        "scholarships",
      ],
      required: true,
    },

    tags: [String],
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    media: {
      featuredImage: String,
      images: [String],
      videoUrl: String,
    },

    meta: {
      views: { type: Number, default: 0 },
      shares: { type: Number, default: 0 },
      readingTime: Number,
    },

    seo: {
      metaTitle: String,
      metaDescription: String,
      keywords: [String],
    },

    status: {
      type: String,
      enum: ["draft", "published", "archived"],
      default: "draft",
    },

    publishedAt: Date,
    scheduledFor: Date,
  },
  { timestamps: true }
);

module.exports = mongoose.model("news", NewsSchema);
