const mongoose = require("mongoose");

const CollegeSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, index: true },
    code: { type: String, unique: true, required: true },
    type: {
      type: String,
      enum: ["Government", "Private", "Semi-Government"],
      required: true,
    },
    establishedYear: Number,
    accreditation: {
      type: String,
      enum: ["NAAC A++", "NAAC A+", "NAAC A", "NBA", "Other"],
    },
    ranking: Number,

    location: {
      address: String,
      city: { type: String, required: true, index: true },
      state: { type: String, required: true, index: true },
      pincode: String,
      coordinates: {
        lat: Number,
        lng: Number,
      },
    },

    contact: {
      phone: String,
      email: String,
      website: String,
    },

    courses: [
      {
        name: { type: String, required: true },
        degree: { type: String, required: true },
        duration: String,
        fees: {
          annual: Number,
          semester: Number,
        },
        seats: Number,
        eligibility: String,
        entranceExam: String,
      },
    ],

    facilities: [
      {
        type: String,
        enum: [
          "Hostel",
          "Library",
          "Sports",
          "Labs",
          "Cafeteria",
          "Medical",
          "Transport",
          "WiFi",
        ],
      },
    ],

    placementStats: {
      averagePackage: Number,
      highestPackage: Number,
      placementRate: Number,
      topRecruiters: [String],
      branchWisePlacements: [
        {
          branch: String,
          averagePackage: Number,
          placementRate: Number,
        },
      ],
    },

    cutoffs: [
      {
        exam: { type: String, required: true },
        year: { type: Number, required: true },
        category: { type: String, required: true },
        branch: String,
        openingRank: Number,
        closingRank: Number,
        round: Number,
      },
    ],

    images: [String],
    featured: { type: Boolean, default: false },
    status: { type: String, enum: ["active", "inactive"], default: "active" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("College", CollegeSchema)
