const mongoose = require("mongoose");

const StudentSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },

    personalInfo: {
      dateOfBirth: Date,
      gender: { type: String, enum: ["Male", "Female", "Other"] },
      phone: String,
      alternatePhone: String,
    },

    academicInfo: {
      currentEducation: {
        level: String,
        institution: String,
        percentage: Number,
        year: Number,
      },
      entranceExams: [
        {
          exam: { type: mongoose.Schema.Types.ObjectId, ref: "Exam" },
          score: Number,
          rank: Number,
          year: Number,
        },
      ],
      category: { type: String, enum: ["General", "OBC", "SC", "ST", "EWS"] },
      subCategory: String,
    },

    preferences: {
      streams: [String],
      states: [String],
      budget: {
        min: Number,
        max: Number,
      },
      collegeType: [String],
    },

    dashboard: {
      wishlist: [{ type: mongoose.Schema.Types.ObjectId, ref: "College" }],
      savedPredictions: [
        { type: mongoose.Schema.Types.ObjectId, ref: "Prediction" },
      ],
      bookedMentors: [
        { type: mongoose.Schema.Types.ObjectId, ref: "Mentorship" },
      ],
      forumPosts: [{ type: mongoose.Schema.Types.ObjectId, ref: "ForumPost" }],
    },

    subscription: {
      type: {
        type: String,
        enum: ["free", "premium", "enterprise"],
        default: "free",
      },
      startDate: Date,
      endDate: Date,
      autoRenew: { type: Boolean, default: false },
    },

    activity: {
      lastLogin: Date,
      loginCount: Number,
      devices: [
        {
          deviceId: String,
          lastActive: Date,
          userAgent: String,
        },
      ],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("student", StudentSchema);
