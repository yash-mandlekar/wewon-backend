const mongoose = require("mongoose");

const MentorshipSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Student",
      required: true,
    },
    mentor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Mentor",
      required: true,
    },

    session: {
      type: { type: String, required: true },
      scheduledDate: { type: Date, required: true },
      duration: Number,
      status: {
        type: String,
        enum: ["scheduled", "completed", "cancelled", "no_show"],
        default: "scheduled",
      },
      meetingLink: String,
      agenda: String,
      notes: String,
    },

    payment: {
      amount: Number,
      currency: { type: String, default: "INR" },
      status: {
        type: String,
        enum: ["pending", "paid", "refunded"],
        default: "pending",
      },
      razorpayOrderId: String,
      razorpayPaymentId: String,
    },

    feedback: {
      rating: { type: Number, min: 1, max: 5 },
      comment: String,
      submittedAt: Date,
    },

    reminders: [
      {
        type: { type: String, enum: ["email", "sms", "push"] },
        sentAt: Date,
        status: String,
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model("mentorship", MentorshipSchema);
