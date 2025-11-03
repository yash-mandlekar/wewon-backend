const mongoose = require("mongoose");

const ExamSchema = mongoose.Schema(
  {
    name: { type: String, required: true, unique: true },
    code: { type: String, unique: true, required: true },
    type: {
      type: String,
      enum: ["Engineering", "Medical", "Management", "Other"],
      required: true,
    },
    conductingBody: String,

    eligibility: {
      ageLimit: {
        min: Number,
        max: Number,
      },
      educationalQualification: String,
      minimumMarks: Number,
    },

    importantDates: {
      registrationStart: Date,
      registrationEnd: Date,
      examDate: Date,
      resultDate: Date,
      counselingStart: Date,
    },

    syllabus: [String],
    examPattern: {
      duration: Number,
      totalMarks: Number,
      markingScheme: String,
      sections: [
        {
          name: String,
          questions: Number,
          marks: Number,
        },
      ],
    },

    applicationFee: {
      general: Number,
      reserved: Number,
      foreign: Number,
    },

    website: String,
    status: {
      type: String,
      enum: ["upcoming", "ongoing", "completed"],
      default: "upcoming",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("exam", ExamSchema);
