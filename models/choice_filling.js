const mongoose = require("mongoose");


const ChoiceFillingSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Student",
      required: true,
    },

    details: {
      name: String,
      rank: Number,
      category: String,
      subCategory: String,
      exam: String,
      type: { type: String, enum: ["Government", "Private", "Both"] },
    },

    choices: [
      {
        priority: Number,
        college: { type: mongoose.Schema.Types.ObjectId, ref: "College" },
        branch: String,
        collegeType: String,
      },
    ],

    pdfReport: {
      url: String,
      generatedAt: Date,
      downloadCount: { type: Number, default: 0 },
      maxDownloads: { type: Number, default: 2 },
    },

    security: {
      isCopyProtected: { type: Boolean, default: true },
      watermarked: { type: Boolean, default: true },
      accessToken: String,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("choice_filling", ChoiceFillingSchema);
