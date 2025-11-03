const mongoose = require("mongoose");

const NotificationSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },

    type: {
      category: {
        type: String,
        enum: ["system", "academic", "payment", "mentorship", "forum"],
        required: true,
      },
      action: String,
    },

    title: { type: String, required: true },
    message: { type: String, required: true },
    data: mongoose.Schema.Types.Mixed,

    channel: {
      email: { sent: Boolean, delivered: Boolean },
      push: { sent: Boolean, delivered: Boolean },
      sms: { sent: Boolean, delivered: Boolean },
    },

    status: {
      type: String,
      enum: ["sent", "delivered", "read", "failed"],
      default: "sent",
    },

    read: { type: Boolean, default: false },
    readAt: Date,

    expiresAt: Date,
  },
  { timestamps: true }
);

module.exports = mongoose.model("notification", NotificationSchema);
