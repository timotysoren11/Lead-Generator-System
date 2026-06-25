const mongoose = require("mongoose");

const leadSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: [true, "Full name is required"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      lowercase: true,
      trim: true,
    },
    phone: {
      type: String,
      required: [true, "Phone number is required"],
      trim: true,
    },
    company: {
      type: String,
      default: "",
      trim: true,
    },
    requirement: {
      type: String,
      required: [true, "Requirement is required"],
      trim: true,
    },

    // Tracking Fields
    emailSent: {
      type: Boolean,
      default: false,
    },
    emailOpened: {
      type: Boolean,
      default: false,
    },
    linkClicked: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Lead", leadSchema);