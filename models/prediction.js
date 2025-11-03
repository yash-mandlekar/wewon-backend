const mongoose = require("mongoose");

const PredictionSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Student",
      required: true,
    },

    input: {
      exam: { type: String, required: true },
      rank: { type: Number, required: true },
      category: { type: String, required: true },
      subCategory: String,
      gender: String,
      state: String,
      preferences: {
        branches: [String],
        states: [String],
        collegeType: [String],
      },
    },

    results: [
      {
        college: { type: mongoose.Schema.Types.ObjectId, ref: "College" },
        branch: String,
        probability: { type: String, enum: ["High", "Medium", "Low"] },
        chance: Number,
        previousYearCutoff: Number,
      },
    ],

    report: {
      pdfUrl: String,
      generatedAt: Date,
      downloadCount: { type: Number, default: 0 },
      watermark: {
        studentId: String,
        timestamp: Date,
      },
    },

    access: {
      isPaid: { type: Boolean, default: false },
      subscriptionUsed: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Subscription",
      },
      expiresAt: Date,
    },
  },
  { timestamps: true }
);


module.exports = mongoose.model("prediction", PredictionSchema);
