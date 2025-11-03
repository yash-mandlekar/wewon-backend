const mongoose = require("mongoose");

const BlogSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    content: { type: String, required: true },
    excerpt: String,

    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    category: {
      type: String,
      enum: [
        "career_guidance",
        "exam_tips",
        "college_reviews",
        "success_stories",
        "news",
      ],
      required: true,
    },

    tags: [String],

    seo: {
      metaTitle: String,
      metaDescription: String,
      keywords: [String],
    },

    media: {
      featuredImage: String,
      images: [String],
    },

    stats: {
      views: { type: Number, default: 0 },
      shares: { type: Number, default: 0 },
      readingTime: Number,
    },

    status: {
      type: String,
      enum: ["draft", "published", "archived"],
      default: "draft",
    },

    publishedAt: Date,
  },
  { timestamps: true }
);

module.exports = mongoose.model("blog", BlogSchema);
