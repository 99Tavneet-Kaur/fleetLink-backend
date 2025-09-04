const mongoose = require("mongoose");

const vehicleSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user",
      default: null,
    },
    vehicleName: {
      type: String,
      default: "",
    },
    vehicleNumber: {
      type: String,
      default: "",
    },
    capacity: {
      type: Number,
      default: "",
    },
    availability: {
      type: Boolean,
      default: true,
    },
    startLoc: {
      companyName: {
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
    destination: {
      companyName: {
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
    noOfTyres: {
      type: Number,
      default: 4,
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

module.exports = mongoose.model("vehicle", vehicleSchema);
