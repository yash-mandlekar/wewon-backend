const ForumPostSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    content: { type: String, required: true },

    author: {
      user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
      },
      role: String,
      isVerified: { type: Boolean, default: false },
    },

    category: {
      type: String,
      enum: [
        "exams",
        "colleges",
        "counseling",
        "placements",
        "tools",
        "general",
      ],
      required: true,
    },

    tags: [String],

    stats: {
      views: { type: Number, default: 0 },
      upvotes: { type: Number, default: 0 },
      downvotes: { type: Number, default: 0 },
      answerCount: { type: Number, default: 0 },
    },

    media: {
      images: [String],
      videos: [String],
      documents: [String],
    },

    moderation: {
      isApproved: { type: Boolean, default: true },
      approvedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
      approvedAt: Date,
      reason: String,
    },

    status: {
      type: String,
      enum: ["active", "closed", "archived"],
      default: "active",
    },
  },
  { timestamps: true }
);

// Forum Comment Schema
const ForumCommentSchema = new mongoose.Schema(
  {
    post: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "ForumPost",
      required: true,
    },
    content: { type: String, required: true },

    author: {
      user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
      },
      role: String,
    },

    parent: { type: mongoose.Schema.Types.ObjectId, ref: "ForumComment" },
    depth: { type: Number, default: 0 },

    votes: {
      upvotes: { type: Number, default: 0 },
      downvotes: { type: Number, default: 0 },
      voters: [
        {
          user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
          type: { type: String, enum: ["upvote", "downvote"] },
        },
      ],
    },

    isAnswer: { type: Boolean, default: false },
    accepted: { type: Boolean, default: false },

    moderation: {
      isApproved: { type: Boolean, default: true },
      reported: { type: Boolean, default: false },
      reports: [
        {
          user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
          reason: String,
          createdAt: Date,
        },
      ],
    },
  },
  { timestamps: true }
);

// Review Schema
const ReviewSchema = new mongoose.Schema(
  {
    college: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "College",
      required: true,
    },
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Student",
      required: true,
    },

    ratings: {
      overall: { type: Number, min: 1, max: 5, required: true },
      academics: { type: Number, min: 1, max: 5 },
      infrastructure: { type: Number, min: 1, max: 5 },
      placements: { type: Number, min: 1, max: 5 },
      faculty: { type: Number, min: 1, max: 5 },
    },

    title: String,
    content: { type: String, required: true },

    pros: [String],
    cons: [String],

    verification: {
      tier: {
        type: String,
        enum: ["tier1", "tier2", "unverified"],
        default: "unverified",
      },
      method: String,
      verifiedAt: Date,
    },

    helpful: {
      count: { type: Number, default: 0 },
      users: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
    },

    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },

    moderatedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    moderatedAt: Date,
  },
  { timestamps: true }
);

// Mentor Review Schema
const MentorReviewSchema = new mongoose.Schema(
  {
    mentor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Mentor",
      required: true,
    },
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Student",
      required: true,
    },
    session: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Mentorship",
      required: true,
    },

    rating: { type: Number, min: 1, max: 5, required: true },
    comment: String,

    aspects: {
      knowledge: Number,
      communication: Number,
      helpfulness: Number,
      punctuality: Number,
    },

    wouldRecommend: Boolean,

    status: { type: String, enum: ["active", "hidden"], default: "active" },
  },
  { timestamps: true }
);

// Media/Video Schema


// Subscription Plan Schema
const SubscriptionPlanSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true },
    code: { type: String, required: true, unique: true },

    type: {
      type: String,
      enum: ["free", "premium", "enterprise"],
      required: true,
    },

    features: {
      predictions: { type: Number, default: 0 },
      choiceFilling: { type: Boolean, default: false },
      mentorSessions: { type: Number, default: 0 },
      advancedReports: { type: Boolean, default: false },
      adFree: { type: Boolean, default: false },
    },

    pricing: {
      amount: { type: Number, required: true },
      currency: { type: String, default: "INR" },
      interval: {
        type: String,
        enum: ["monthly", "quarterly", "yearly"],
        required: true,
      },
      trialDays: { type: Number, default: 0 },
    },

    status: { type: String, enum: ["active", "inactive"], default: "active" },
  },
  { timestamps: true }
);

// Subscription Schema
const SubscriptionSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Student",
      required: true,
    },
    plan: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "SubscriptionPlan",
      required: true,
    },

    payment: {
      razorpaySubscriptionId: String,
      razorpayOrderId: String,
      razorpayPaymentId: String,
      amount: Number,
      currency: { type: String, default: "INR" },
    },

    status: {
      type: String,
      enum: ["active", "cancelled", "expired", "pending"],
      default: "pending",
    },

    period: {
      startDate: { type: Date, required: true },
      endDate: { type: Date, required: true },
      cancelledAt: Date,
    },

    autoRenew: { type: Boolean, default: true },
    usage: {
      predictionsUsed: { type: Number, default: 0 },
      sessionsUsed: { type: Number, default: 0 },
    },
  },
  { timestamps: true }
);

// Payment/Invoice Schema


// Scholarship Schema
const ScholarshipSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    provider: { type: String, required: true },

    eligibility: {
      minAge: Number,
      maxAge: Number,
      minMarks: Number,
      categories: [String],
      states: [String],
      gender: String,
      familyIncome: Number,
    },

    benefits: {
      amount: Number,
      type: { type: String, enum: ["one-time", "yearly"] },
      coverage: [String],
    },

    importantDates: {
      applicationStart: Date,
      applicationEnd: Date,
      resultDate: Date,
    },

    documents: [String],
    applicationLink: String,

    stats: {
      applications: { type: Number, default: 0 },
      views: { type: Number, default: 0 },
    },

    status: { type: String, enum: ["active", "inactive"], default: "active" },
  },
  { timestamps: true }
);

// Notification Schema


// Feedback/Grievance Schema
const FeedbackSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },

    type: {
      type: String,
      enum: ["feedback", "complaint", "suggestion", "bug_report"],
      required: true,
    },

    category: {
      type: String,
      enum: ["website", "tools", "mentorship", "payment", "content", "other"],
    },

    subject: { type: String, required: true },
    description: { type: String, required: true },

    attachments: [
      {
        filename: String,
        url: String,
      },
    ],

    status: {
      type: String,
      enum: ["open", "in_progress", "resolved", "closed"],
      default: "open",
    },

    priority: {
      type: String,
      enum: ["low", "medium", "high", "critical"],
      default: "medium",
    },

    assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: "User" },

    resolution: {
      notes: String,
      resolvedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
      resolvedAt: Date,
    },

    followUp: {
      required: { type: Boolean, default: false },
      scheduled: Date,
    },
  },
  { timestamps: true }
);

// Blog/Article Schema


// Analytics/Tracking Schema


// Security Log Schema
const SecurityLogSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    ip: String,
    userAgent: String,

    action: {
      type: String,
      enum: [
        "login",
        "logout",
        "failed_login",
        "password_change",
        "profile_update",
        "suspicious_activity",
        "ip_blocked",
      ],
      required: true,
    },

    details: mongoose.Schema.Types.Mixed,
    severity: {
      type: String,
      enum: ["low", "medium", "high", "critical"],
      default: "low",
    },

    status: { type: String, enum: ["success", "failure", "blocked"] },

    location: {
      country: String,
      city: String,
      coordinates: {
        lat: Number,
        lng: Number,
      },
    },
  },
  { timestamps: true }
);

// Admin Settings Schema
const AdminSettingsSchema = new mongoose.Schema(
  {
    key: { type: String, required: true, unique: true },
    value: mongoose.Schema.Types.Mixed,
    type: {
      type: String,
      enum: ["string", "number", "boolean", "array", "object"],
      required: true,
    },
    category: String,
    description: String,
    updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
);