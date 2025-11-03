const mongoose = require("mongoose");

const MentorSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },

    profile: {
      designation: String,
      experience: Number,
      specialization: [String],
      education: [
        {
          degree: String,
          institution: String,
          year: Number,
        },
      ],
      bio: String,
      achievements: [String],
      languages: [String],
    },

    availability: {
      days: [
        {
          type: String,
          enum: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday",
          ],
        },
      ],
      timeSlots: [
        {
          start: String,
          end: String,
        },
      ],
      timezone: String,
    },

    services: [
      {
        type: {
          type: String,
          enum: ["career_counseling", "admission_guidance", "exam_preparation"],
        },
        duration: Number,
        price: Number,
        currency: { type: String, default: "INR" },
      },
    ],

    ratings: {
      average: { type: Number, default: 0 },
      count: { type: Number, default: 0 },
      reviews: [{ type: mongoose.Schema.Types.ObjectId, ref: "MentorReview" }],
    },

    stats: {
      sessionsCompleted: { type: Number, default: 0 },
      studentsHelped: { type: Number, default: 0 },
      responseRate: Number,
    },

    verification: {
      verified: { type: Boolean, default: false },
      documents: [
        {
          type: String,
          url: String,
          status: {
            type: String,
            enum: ["pending", "approved", "rejected"],
            default: "pending",
          },
        },
      ],
    },

    status: {
      type: String,
      enum: ["active", "inactive", "on_break"],
      default: "active",
    },
  },
  { timestamps: true }
);


module.exports = mongoose.model("mentor", MentorSchema);
