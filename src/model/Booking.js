const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
  {
    vehicleId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "vehicle",
      default: null,
    },
    bookingUserId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user",
      default: null,
    },
    capacity: {
      type: Number,
      default: "",
    },
    fromLoc: {
      appartment: {
        type: String,
        default: "",
      },
      street: {
        type: String,
        default: "",
      },
      locality: {
        type: String,
        default: "",
      },
      state: {
        type: String,
        default: "",
      },
      pincode: {
        type: String,
        default: "",
      },
    },
    toLoc: {
      appartment: {
        type: String,
        default: "",
      },
      street: {
        type: String,
        default: "",
      },
      locality: {
        type: String,
        default: "",
      },
      state: {
        type: String,
        default: "",
      },
      pincode: {
        type: String,
        default: "",
      },
    },
    date: {
      type: Date,
    },
    endTime: {
      type: Date,
    },
    rideDuration: {
      type: String,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("booking", bookingSchema);
