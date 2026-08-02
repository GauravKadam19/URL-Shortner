const mongoose = require("mongoose");

const urlSchema = mongoose.Schema(
  {
    name: {
      type: String,
      required: true
    },
    fullUrl: {
      type: String,
      required: true,
    },
    shortCode: {
      type: String,
      required: true,
      unique: true,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user",
    },
    clicks: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

const Url = mongoose.model("url", urlSchema);


module.exports = Url;