const mongoose = require("mongoose");

const AnalyticsSchema = new mongoose.Schema({
  type: {
    type: String,
    enum: ["page_view", "tool_usage", "prediction", "search", "conversion"],
    required: true,
  },

  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  sessionId: String,

  data: {
    page: String,
    tool: String,
    query: String,
    resultCount: Number,
    duration: Number,
    conversionValue: Number,
  },

  device: {
    userAgent: String,
    screenResolution: String,
    language: String,
  },

  location: {
    ip: String,
    country: String,
    city: String,
  },

  timestamp: { type: Date, default: Date.now },
});

module.exports = mongoose.model("analytics", AnalyticsSchema);
