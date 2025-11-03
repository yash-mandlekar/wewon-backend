const mongoose = require("mongoose");

const PaymentSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Student",
      required: true,
    },

    type: {
      type: String,
      enum: ["subscription", "mentorship", "prediction", "report"],
      required: true,
    },

    reference: {
      subscription: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Subscription",
      },
      mentorship: { type: mongoose.Schema.Types.ObjectId, ref: "Mentorship" },
      prediction: { type: mongoose.Schema.Types.ObjectId, ref: "Prediction" },
    },

    razorpay: {
      orderId: { type: String, required: true },
      paymentId: String,
      signature: String,
    },

    amount: {
      total: { type: Number, required: true },
      tax: Number,
      discount: Number,
      currency: { type: String, default: "INR" },
    },

    status: {
      type: String,
      enum: ["pending", "completed", "failed", "refunded"],
      default: "pending",
    },

    invoice: {
      number: String,
      pdfUrl: String,
      generatedAt: Date,
    },

    refund: {
      requested: { type: Boolean, default: false },
      reason: String,
      status: { type: String, enum: ["pending", "approved", "rejected"] },
      processedAt: Date,
      amount: Number,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("payment", PaymentSchema);
